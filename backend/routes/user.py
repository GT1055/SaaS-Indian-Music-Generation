# app/routers/user_router.py

from fastapi import APIRouter, HTTPException, Body, Depends,Query
from app.models.pydantic_models import (
    UserSchema,
    UserLoginSchema,
    PasswordResetRequest,
    UserPasswordReset,
    UserPasswordForget,
    UserAccountReset,
    GoogleAuthSchema,
    VerifyEmailRequest,
    ResendCodeRequest
)
from app.handlers.mongodbhandler import mongo_handler
from app.functions.password_functions import hashed_password, checked_password
from datetime import timedelta
from app.auth.jwt_handler import signJWT
from app.auth.jwt_bearer import JWTBearer
from typing import Optional
from google.auth.transport import requests
from google.oauth2 import id_token
import random
import string
from dotenv import load_dotenv
import os
from app.SMTP.smtp import send_email
load_dotenv()

user_router = APIRouter()

GOOGLE_CLIENT_ID = os.getenv('GOOGLE_CLIENT_ID')
print ('GOOGLE_CLIENT_ID', GOOGLE_CLIENT_ID)
# ---------------------
# User Signup (Create)
# ---------------------


@user_router.post("/user/signup", tags=["user"], summary="Register a new user")
async def user_signup(user: UserSchema):
    """
    Registers a new user by saving their details and generating a 4-digit email confirmation code.
    """
    try:
        print("User data:", user)

        # Check if the email is already registered
        users =await mongo_handler.check_account_exists(user.email)
        print("Checking if user exists:", users)
        if users:
            raise HTTPException(status_code=400, detail="Email already registered")

        # Hash the user's password before saving it
        hashed_pwd = hashed_password(user.password)
        print("Hashed password:", hashed_pwd)

        # Generate a 4-digit verification code
        verification_code = f"{random.randint(1000, 9999)}"
        print("Generated verification code:", verification_code)

        # Update the user object with the hashed password and verification code
        db_user = user.model_dump()  # Or user.dict() depending on the Pydantic version
        db_user['password'] = hashed_pwd
        db_user['verification_code'] = verification_code
        db_user['is_verified'] = False  # Mark as not verified initially

        # Send the verification email
        send_email(
            user.email,
            "Email Verification",
            message=f"Your verification code is: {verification_code}"
        )
        
        # Save the user to the database
        mongo_handler.save_user(db_user)

        return {"message": "Signup has been created successfully. Please check your email for the verification code."}

    except Exception as e:
        print("Error saving user to MongoDB:", e)
        raise HTTPException(status_code=500, detail=f"Error from database: {e}")


# ---------------------
# User Login
# ---------------------
@user_router.post("/user/login", tags=["user"], summary="User login")
async def user_login(user: UserLoginSchema = Body(...)):
    """
    Authenticates a user and returns a JWT token upon successful login.
    """
    print("Login request:", user)
    
    # Check if the user exists in the database
    user_record = await mongo_handler.check_account_exists(user.email)
    if not user_record:
        print("User not found:", user.email)
        raise HTTPException(status_code=401, detail="Incorrect email or password")
    
    # Check if the provided password matches the stored password
    if not checked_password(user.password, user_record["password"]):
        print("Password mismatch for user:", user.email)
        raise HTTPException(status_code=401, detail="Incorrect email or password")
    
    # Generate JWT token
    token = signJWT(user.email)  # signJWT is your JWT token generator function
    print("Generated JWT token:", token)
    
    # Return the token and user information as a properly structured dictionary
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "id": str(user_record["_id"]),  # Convert the MongoDB ObjectId to string if necessary
            "email": user_record["email"],
            "name": user_record.get("name", ""),
            "is_verified":  user_record["is_verified"]
        }
    } # Returns {"access_token": "<token>", "token_type": "bearer"}

#--------------------
# Google Authentication
#--------------------
def generate_random_string(length=12):
    # Define the characters to choose from (letters and digits)
    characters = string.ascii_letters + string.digits  # 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    # Randomly select 'length' characters from the pool
    random_string = ''.join(random.choice(characters) for _ in range(length))
    return random_string

@user_router.post("/user/google-auth")
async def google_auth(google_auth: GoogleAuthSchema):
    try:
        # Verify the Google ID token
        id_info = id_token.verify_oauth2_token(
            google_auth.idToken,
            requests.Request(),
            GOOGLE_CLIENT_ID
        )
        print (id_info)
        if id_info['iss'] not in ['accounts.google.com', 'https://accounts.google.com']:
            raise HTTPException(status_code=401, detail="Invalid Google issuer")

        email = id_info.get("email")
        name = id_info.get("name")
        print (email)
        if not email:
            raise HTTPException(status_code=400, detail="Google token missing email")

        # Check if the user exists in the database
        user_record = await mongo_handler.check_account_exists(email)
        if not user_record:
            # Create a new user if they don't exist
            random_password = generate_random_string()
            print("Creating new user:", random_password)
            hashed_password = hashed_password(random_password)
            # Prepare the user data
            new_user_data = {
                "email": email,
                "name": name,
                "password": hashed_password,
                "googleId": id_info.get("sub"),
                "isEmailVerified": True,
            }
            # Save the new user to the database
            mongo_handler.save_user(new_user_data)
            user_record = new_user_data  # Set user_record to newly created user for token generation
            
        # Generate a JWT token for the authenticated user
        token = signJWT(user_record['email'])
        print ("user_record",user_record)
        print("Generated JWT token:", token)
        user_id = str(user_record["_id"]) 
        # Return the JWT token and user details
        return {
            "success": True,
            "access_token": token,
            "token_type": "bearer",
            "user": {
                "user_id": user_id,
                "email": user_record["email"],
                "fullname": user_record["fullname"],
                
            }
        }

    except ValueError as e:
        # Token is invalid
        print("Token verification failed:", e)
        raise HTTPException(status_code=401, detail="Invalid token")
    except Exception as e:
        
        
        
        print("error is here:", e)
        raise HTTPException(status_code=500, detail="Internal server error")


#-------------------
# verify Email Address
#-------------------

@user_router.post("/user/verify-email")
async def verify_email(payload: VerifyEmailRequest):
    try:
        # Use payload.email and payload.code to access the request body data
        print(f"Received verification request for email: {payload.email} with code: {payload.code}")
        
        # Retrieve user by email
        user_data = await mongo_handler.check_account_exists(payload.email)
        if not user_data:
            print("User not found")
            raise HTTPException(status_code=404, detail="User not found")

        # Check if the verification code matches
        if user_data.get('verification_code') == payload.code:
            # Update user as verified
            mongo_handler.update_user(payload.email, {"is_verified": True, "verification_code": None})
            print("Email verified successfully")
            return {"message": "Email verified successfully."}
        else:
            print("Invalid verification code")
            raise HTTPException(status_code=400, detail="Invalid verification code")

    except Exception as e:
        print("Error verifying email:", e)
        raise HTTPException(status_code=500, detail=f"Error from database: {e}")


#-------------------
# verify Email Address
#-------------------
def generate_verification_code():
    return f"{random.randint(1000, 9999)}"

@user_router.post("/user/resend-code")
async def resend_verification_code(payload: ResendCodeRequest):
    try:
        # Access the email from the payload
        email = payload.email

        # Check if the user exists
        user_data = await mongo_handler.check_account_exists(email)
        print(user_data)
        if not user_data:
            raise HTTPException(status_code=404, detail="User not found")

        # Generate a new verification code
        new_code = generate_verification_code()
        print(new_code)

        # Update user with the new verification code
        mongo_handler.update_user(email, {"verification_code": new_code ,"is_verified":False  })

        # Send an email with the new code
        send_email(
            email,
            "Email Verification",
            message=f"Your verification code is: {new_code}"
        )
        
        return {"message": "Verification code resent successfully."}
    
    except Exception as e:
        print("Error resending verification code:", e)
        raise HTTPException(status_code=500, detail="Could not resend verification code.")

# ---------------------
# Forgot Password
# ---------------------
@user_router.post("/forgot-password", tags=["account settings"], summary="Initiate password reset")
async def forgot_password(request: PasswordResetRequest):
    """
    Initiates the password reset process by generating a reset token for the user.
    """
    try:
        user =await  mongo_handler.check_account_exists(request.email)
        if not user:
            raise HTTPException(status_code=404, detail="Email not registered")

        baseurl = os.getenv("base_url")
        # Generate a URL with the reset token
        reset_link = "http://localhost:5173/set-password"
        safe_dashboard_link = "https://saas-music-git-staging-octalooptechnologies-projects.vercel.app/"
        safe_name = request.email
        # Send an email with the reset link
        html_message = f"""
Hello {safe_name},

Welcome to Tune Ai! We're excited to have you with us.

To get started, please set your password by visiting the following link:

Set Your Password on this link:https://saas-music-git-staging-octalooptechnologies-projects.vercel.app/set-password/{safe_name}

As a subscriber, you’ll receive:

    Updates on government contract insights.
    Tips for growing your business through contracts.
    Access to our free learning center, webinars, and resources.

Stay tuned for our newsletters! If you have any questions, feel free to reach out—we’re here to help.

Welcome aboard!

Warm regards,
Tune Ai Team
"""


      
        send_email(
            request.email,
            "Welcome to Tune Ai - Set Your Password",
            message=html_message)
        
        return {"message": "Password reset token generated.", "reset_token": ""}
    except HTTPException as http_exception:
        print("HTTPException:", http_exception.detail)
        raise http_exception
    except Exception as e:
        error_message = f"Failed to generate reset token: {str(e)}"
        print("Exception during forgot password:", e)
        raise HTTPException(status_code=500, detail=error_message)


# ---------------------
# Enter New Password
# ---------------------
@user_router.post("/enter-new-password", tags=["account settings"], summary="Reset password with token")
async def update_password(request: UserPasswordForget):
    """
    Updates the user's password without requiring a reset token.
    """
    print("Update password request:", request)
    
    # Check if new_password and confirm_password match
    if request.new_password != request.confirm_password:
        raise HTTPException(
            status_code=400, detail="New password and confirm password do not match"
        )
    
    # Check if the user exists
    user = await mongo_handler.check_account_exists(request.email)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    try:
        # Hash the new password and update it in the database
        hashed_pwd = hashed_password(request.new_password)
        mongo_handler.update_user_password(request.email, hashed_pwd)
        print("Password updated successfully for user:", request.email)
        return {"message": "Password updated successfully"}
    
    except Exception as e:
        print("Error updating password:", e)
        raise HTTPException(status_code=500, detail="Failed to update password")


# ---------------------
# Reset Password
# ---------------------
@user_router.post("/reset-password", tags=["account settings"], summary="Reset password with current password")
async def reset_password(request: UserPasswordReset):
    """
    Resets the user's password after verifying the current password.
    """
    print("Reset password request:", request)
    
    # Check if new_password and confirm_password match
    if request.new_password != request.confirm_password:
        raise HTTPException(
            status_code=400, detail="New password and confirm password do not match"
        )
    
    # Check if the user exists
    user = await mongo_handler.check_account_exists(request.email)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    try:
        # Verify the current password
        if checked_password(request.password, user["password"]):
            try:
                # Update the password
                mongo_handler.update_user_password(
                    request.email, hashed_password(request.new_password)
                )
                print("Password reset successfully for user:", request.email)
                return {"message": "Password updated successfully"}
            except Exception as e:
                print("Error updating password:", e)
                raise HTTPException(status_code=500, detail="Failed to update password")
        else:
            raise HTTPException(
                status_code=400, detail="Incorrect current password."
            )
    except HTTPException as http_exception:
        print("HTTPException:", http_exception.detail)
        raise http_exception
    except Exception as e:
        print("Exception during password reset:", e)
        raise HTTPException(status_code=500, detail="Something went wrong")


# ---------------------
# Reset Account Details
# ---------------------
@user_router.post("/user/reset-account-details", tags=["account settings"], summary="Update account details")
async def reset_details(
    request: UserAccountReset,
    payload: dict = Depends(JWTBearer())  # JWT token dependency to authenticate and retrieve user data
):
    """
    Updates the user's account details like fullname and profile picture.
    """
    print("Reset account details request:", request.id)
    id = request.id
    # Extract user ID from JWT payload
    # image_data = base64.b64decode(request.profile_picture)
    user_id = payload.get('user_id')
    if not user_id:
        raise HTTPException(status_code=400, detail="User ID not found in token")

    # Check if the user exists in the database by user_id
    user = await mongo_handler.check_account_exists_id(request.id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    try:
        # Verify the current password
    
            try:
                # Update user information in the database
                mongo_handler.update_user_info(
                    email=user_id, 
                    user_id=request.id,
                    fullname=request.fullname, 
                    profile_picture=request.profile_picture,
                    Handle=request.handle,
                    Profile_Description = request.profile_description
                )
                print("Account information updated for user:", user_id)
                return {"message": "Account information updated successfully."}
            except Exception as e:
                print("Error updating account info:", e)
                raise HTTPException(
                    status_code=500, detail="Failed to update account information."
                )
    
    except HTTPException as http_exception:
        print("HTTPException:", http_exception.detail)
        raise http_exception
    except Exception as e:
        print("Exception during account details reset:", e)
        raise HTTPException(status_code=500, detail="Something went wrong.")

# ---------------------
# Get User Email (Protected)
# ---------------------
@user_router.get("/get-email", tags=["user"], summary="Get authenticated user's email")
def get_file_link(payload: dict = Depends(JWTBearer())):
    """
    Retrieves the email of the authenticated user.
    """
    email = payload.get("user_id")
    print("Fetching email for user:", email)
    return {"email": email}

# ---------------------
# Get User Info (Protected)
# ---------------------
@user_router.get("/user/get-user-info/{id}", tags=["user"], summary="Get authenticated user's information")
async def get_account_detail(
   id: str ,
    payload: dict = Depends(JWTBearer())
):
    """
    Retrieves detailed information of the authenticated user.
    """
    print(id)
    user_id = payload.get("user_id")
    print("Fetching user info for:", user_id)

    user_info =  await mongo_handler.check_account_exists_id(id)
    if not user_info:
        raise HTTPException(status_code=404, detail="User information not found")

    # Convert ObjectId to string and restructure the data
    user_info_converted = {
        "id": str(user_info["_id"]),
        "email": user_info.get("email"),
        "fullname": user_info.get("fullname"),
        "profile_picture": user_info.get("profile_picture"),
        "handle": user_info.get("handle"),
        "profile_description": user_info.get("profile_description"),
    }

    print("Converted user info:", user_info_converted)
    return user_info_converted

# ---------------------
# Delete User (Protected)
# ---------------------
@user_router.delete("/user/delete", tags=["user"], summary="Delete authenticated user's account")
async def delete_user(payload: dict = Depends(JWTBearer())):
    """
    Deletes the authenticated user's account.
    """
    email = payload.get("user_id")
    print("Deleting user account for:", email)
    
    user_exists = await mongo_handler.check_account_exists(email)
    if not user_exists:
        raise HTTPException(status_code=404, detail="User not found")
    
    try:
        mongo_handler.delete_user(email)
        print("User account deleted for:", email)
        return {"message": "User account deleted successfully."}
    except Exception as e:
        print("Error deleting user account:", e)
        raise HTTPException(status_code=500, detail="Failed to delete user account.")
