# app/utils/s3_upload.py

import boto3
from botocore.exceptions import NoCredentialsError, ClientError
import os
import uuid
from typing import List
# from models.pydantic_models import settings
from dotenv import load_dotenv
load_dotenv(override=True)
from fastapi import FastAPI, File, UploadFile, HTTPException
import requests
from io import BytesIO
from uuid import uuid4
import aiohttp


ALLOWED_CONTENT_TYPES = [
    # Image MIME types
    "image/png",
    "image/jpeg",
    "image/jpg",
    "image/gif",
    "image/bmp",
    "image/webp",
    "image/tiff",
    "image/svg+xml",

    # Audio MIME types
    "audio/mpeg",       # .mp3
    "audio/wav",        # .wav
    "audio/ogg",        # .ogg
    "audio/m4a",        # .m4a
    "audio/aac",        # .aac
    "audio/x-aiff",     # .aiff
    "audio/flac",       # .flac
    "audio/x-ms-wma",   # .wma
]

import boto3
from botocore.exceptions import NoCredentialsError
from fastapi import HTTPException, UploadFile

def upload_image_to_s3(file: UploadFile, bucket_name: str, object_name: str = None) -> str:
    """
    Upload an image to an AWS S3 bucket with content type.

    Parameters:
    - file (UploadFile): The file object to be uploaded.
    - bucket_name (str): The name of the S3 bucket to upload to.
    - object_name (str, optional): The name of the file in the S3 bucket. If not provided,
      the file's name with extension is used.

    Returns:
    - str: The URL of the uploaded image in the S3 bucket.
    """
    folder_name = "image"
    s3_client = boto3.client('s3')
    
    print(f"Uploading file {file.filename} to bucket {bucket_name}and objectname is {object_name}")

    # Set default object name if none is provided
    object_name = f"{folder_name}/{file.filename}"
    
    try:
        # Ensure file has a valid file-like object
        if not hasattr(file, "file"):
            raise ValueError("Invalid file object")

        # Upload file to S3
        s3_client.upload_fileobj(
            file.file,
            bucket_name,
            object_name,
            ExtraArgs={"ContentType": file.content_type}  # Set the content type
        )

        # Generate the public file URL
        file_url = f"https://{bucket_name}.s3.amazonaws.com/{object_name}"
        return file_url

    except NoCredentialsError:
        raise HTTPException(status_code=401, detail="AWS credentials are not available.")
    except ValueError as ve:
        raise HTTPException(status_code=400, detail=str(ve))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to upload file: {str(e)}")





# async def upload_audio_to_s3(file_url, bucket_name):
#     try:
#         # Step 1: Download the audio file from the given URL
#         print(f"Starting download from URL: {file_url}")
#         response = requests.get(file_url, stream=True)
#         print(f"Download response status: {response.status_code}")
#         response.raise_for_status()  # Check for errors with the request

#         # Step 2: Create a unique object name for S3 using UUID
#         extension = ".mp3"
#         object_name = f"song_{uuid4()}{extension}"  # Unique name for each song
#         print(f"Generated unique S3 object name: {object_name}")

#         # Convert response content to a file-like object
#         audio_stream = BytesIO(response.content)
#         print("Converted response content to a file-like object for S3 upload")

#         # Step 3: Upload the audio file to S3
#         print(f"Initiating upload to S3 bucket '{bucket_name}' with object name '{object_name}'")
#         s3_client = boto3.client('s3')
#         s3_client.upload_fileobj(
#             audio_stream,
#             bucket_name,
#             object_name,
#             ExtraArgs={"ContentType": "audio/mpeg"}  # Set the content type to audio/mpeg
#         )
#         print("Upload to S3 completed successfully")

#         # Construct and return the URL of the uploaded file in S3
#         s3_url = f"https://{bucket_name}.s3.amazonaws.com/{object_name}"
#         print(f"File uploaded successfully to {s3_url}")
#         return s3_url

#     except requests.exceptions.RequestException as e:
#         print("Error during file download:", e)
#         return None
#     except NoCredentialsError:
#         print("AWS credentials are not available")
#         return None
#     except Exception as e:
#         print("An unexpected error occurred during the S3 upload:", e)
#         return None

async def upload_audio_to_s3(file_url, bucket_name):
    try:
        # Step 1: Download the audio file from the given URL asynchronously
        print(f"Starting download from URL: {file_url}")
        
        async with aiohttp.ClientSession() as session:
            async with session.get(file_url) as response:
                print(f"Download response status: {response.status}")
                if response.status != 200:
                    raise Exception(f"Failed to download the file. Status code: {response.status}")
                
                # Step 2: Generate a unique object name for S3 using UUID
                extension = ".mp3"
                object_name = f"song_{uuid4()}{extension}"  # Unique name for each song
                print(f"Generated unique S3 object name: {object_name}")

                # Step 3: Store the file content into BytesIO (file-like object)
                audio_content = await response.read()  # Asynchronously read the response content
                audio_stream = BytesIO(audio_content)  # Wrap the byte content into a file-like object

                # Step 4: Create an S3 client and upload the content
                s3_client = boto3.client('s3')
                print(f"Initiating upload to S3 bucket '{bucket_name}' with object name '{object_name}'")
                s3_client.upload_fileobj(audio_stream, bucket_name, object_name, ExtraArgs={"ContentType": "audio/mpeg"})
                print("Upload to S3 completed successfully")

                # Construct the URL for the uploaded file
                s3_url = f"https://{bucket_name}.s3.amazonaws.com/{object_name}"
                print(f"File uploaded successfully to {s3_url}")
                return s3_url

    except aiohttp.ClientError as e:
        print(f"Error during file download: {e}")
        return None
    except NoCredentialsError:
        print("AWS credentials are not available")
        return None
    except Exception as e:
        print(f"An unexpected error occurred during the S3 upload: {e}")
        return None