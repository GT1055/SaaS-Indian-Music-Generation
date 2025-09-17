# app/models/pydantic_models.py

from pydantic import BaseModel, EmailStr, Field, model_validator,field_validator
import base64
# from pydantic import BaseModel, Field, validator
from typing import Optional,Any
import datetime
from dotenv import load_dotenv

load_dotenv()

class UserLoginSchema(BaseModel):
    email: EmailStr = Field(...)
    password: str = Field(..., min_length=6)

class PasswordResetRequest(BaseModel):
    email: EmailStr = Field(..., example="maazamj@gmail.com")

class UserPasswordForget(BaseModel):
    email: EmailStr = Field(..., example="maazamj@gmail.com")
    new_password: str = Field(..., min_length=6, example="NewPass123@#")
    confirm_password: str = Field(..., min_length=6, example="NewPass123@#")
    
    @model_validator(mode='after')
    def check_passwords_match(self):
        if self.new_password != self.confirm_password:
            raise ValueError('New password and confirm password do not match')
        return self

class UserPasswordReset(BaseModel):
    email: EmailStr = Field(..., example="maazamj@gmail.com")
    password: str = Field(..., min_length=6, example="OldPass123@#")
    new_password: str = Field(..., min_length=6, example="NewPass123@#")
    confirm_password: str = Field(..., min_length=6, example="NewPass123@#")
    
    @model_validator(mode='after')
    def check_passwords_match(self):
        if self.new_password != self.confirm_password:
            raise ValueError('New password and confirm password do not match')
        return self

class GoogleAuthSchema(BaseModel):
    idToken: str

class UserAccountReset(BaseModel):
    id: str = Field(..., example="Maaz Amjad")
    fullname: Optional[str] = Field(None, example="Maaz Amjad")
    profile_picture: Optional[str] = Field(
        None, 
        example="iVBORw0KGgoAAAANSUhEUgAA...", 
    )
    handle: str = Field(..., example="maaz0301")
    profile_description: str = Field(..., example="Hi, how are you? What can you do?")
    
class VerifyToken(BaseModel):
    email: EmailStr = Field(..., example="maazamj@gmail.com")  # Optional based on your use case
    token: str = Field(..., example="123456")
    
class UserSchema(BaseModel):
    email: EmailStr = Field(..., example="maazamj@gmail.com")
    password: str = Field(..., min_length=6, example="CurrentPass123@#")
    fullname: Optional[str] = Field(None, example="Maaz Amjad")
    profile_picture: Optional[str] 
    remember_me : Optional[bool] = Field(None, example="Remember")

class ResetCode(BaseModel):
    email: EmailStr = Field(..., example="maazamj@gmail.com")
    code: str = Field(..., example="123456")
    timestamp: datetime.datetime = Field(..., example="2024-04-01T12:00:00Z")

class UserSchemaInsert(BaseModel):
    fullname: str = Field(..., example="Maaz Amjad")
    email: EmailStr = Field(..., example="maazamj@gmail.com")
    password: str = Field(..., min_length=6, example="Khan123@#")
    profile_picture: Optional[str] = Field("", example="https://example.com/image.jpg")

class MongoSignupAuth(BaseModel):
    email: EmailStr = Field(..., example="maazamj@gmail.com")
    code: str = Field(..., example="123456")
    password: str = Field(..., min_length=6, example="Khan123@#")
    confirm_password: str = Field(..., min_length=6, example="Khan123@#")
    fullname: str = Field(..., example="Maaz Amjad")
    
    @model_validator(mode='after')
    def check_passwords_match(self):
        if self.password != self.confirm_password:
            raise ValueError('Password and confirm password do not match')
        return self

class Getid(BaseModel):
    id:str= Field(...,exapmle="gafghasdgf231hgasf123")
    
class VerifyEmailRequest(BaseModel):
    email: str
    code: str
    
class ResendCodeRequest(BaseModel):
    email: str 
    
    