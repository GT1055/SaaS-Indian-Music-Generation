# mongodbhandler.py

from pymongo import MongoClient
from pymongo.errors import PyMongoError
from app.models.pydantic_models import ResetCode
from typing import Optional, List
import os
from dotenv import load_dotenv
from bson import ObjectId
from typing import Optional
from pymongo.errors import PyMongoError

load_dotenv()

MONGODB_URI = os.getenv("MONGODB_URL", "mongodb://localhost:27017")
client = MongoClient(MONGODB_URI)
db = client["fastapi_db"]  # Replace with your database name
users_collection = db["users"]

class MongoHandler:
    async def check_account_exists(self, email: str) -> Optional[dict]:
        return users_collection.find_one({"email": email})
    
    async def check_account_exists_id(self, id: str) -> Optional[dict]:
        return users_collection.find_one({"_id": ObjectId(id)})
    
    
    def save_user(self, user: dict):
        try:
            users_collection.insert_one(user)
            print("User saved:", user)
        except PyMongoError as e:
            print("Error saving user:", e)
            raise e
    
    def update_user_password(self, email: str, new_password: str):
        try:
            result = users_collection.update_one(
                {"email": email}, 
                {"$set": {"password": new_password}}
            )
            print(f"Password updated for {email}: {result.modified_count} document(s) modified.")
        except PyMongoError as e:
            print("Error updating password:", e)
            raise e
    

    def update_user_info(self, email: str, fullname: Optional[str] = None, profile_picture: Optional[str] = None, Profile_Description: Optional[str] = None, Handle: Optional[str] = None, user_id: str = None):
        update_data = {}
        
        if fullname:
            update_data["fullname"] = fullname
        if profile_picture:
            update_data["profile_picture"] = profile_picture
        if Profile_Description:
            update_data["profile_description"] = Profile_Description
        if Handle:
            update_data["handle"] = Handle
     
        try:
            # Convert the string id to ObjectId for querying
            result = users_collection.update_one(
                {"_id": ObjectId(user_id)},  # Ensuring the _id is an ObjectId
                {"$set": update_data}
            )
            
            print(f"User info updated for {email}: {result.modified_count} document(s) modified.")
            return result.modified_count  # Optionally return the count of modified documents
        except PyMongoError as e:
            print("Error updating user info:", e)
            raise HTTPException(status_code=500, detail="Failed to update user info.")
        except Exception as e:
            print("An unexpected error occurred:", e)
            raise HTTPException(status_code=500, detail="An unexpected error occurred.")

       
    
    def check_info_exists(self, email: str) -> Optional[dict]:
        return users_collection.find_one({"email": email}, {"password": 0})  # Exclude password
    
    def delete_user(self, email: str):
        try:
            result = users_collection.delete_one({"email": email})
            print(f"User deleted: {email}, Documents deleted: {result.deleted_count}")
        except PyMongoError as e:
            print("Error deleting user:", e)
            raise e

    def update_user(self, email: str, updates: dict):
        try:
            """
            Updates the user's document in the database with the provided fields.
            """
            result = users_collection.update_one({"email": email}, {"$set": updates})
            if result.matched_count == 0:
                raise e
        except PyMongoError as e:
            print("Error deleting user:", e)
            raise e

    

# Instantiate the handler
mongo_handler = MongoHandler()
 