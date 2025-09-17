from fastapi import FastAPI, HTTPException, Body, Depends,Request
from app.models.pydantic_models import (
    UserSchema,
    MongoSignupAuth,
    UserLoginSchema,
    PasswordResetRequest,
    UserPasswordReset,
    UserPasswordForget,
    UserAccountReset,
    ResetCode,
    UserSchemaInsert
)
from app.handlers.mongodbhandler import mongo_handler
from app.SMTP.smtp import send_email
from app.functions.password_functions import hashed_password, checked_password
import datetime
from datetime import timedelta
import random
from app.auth.jwt_handler import signJWT
# from app.auth.jwt_bearer import JWTBearer2
from routes.user import user_router
from starlette.middleware.cors import CORSMiddleware
from starlette.middleware.base import BaseHTTPMiddleware
from routes.aws_s3_bucket_route import aws_s3_bucket_router
from routes.songcreation import song_router
from routes.playlist_route import playlist_router
app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)
app.include_router(user_router)
app.include_router(aws_s3_bucket_router)
app.include_router(song_router)
app.include_router(playlist_router)
