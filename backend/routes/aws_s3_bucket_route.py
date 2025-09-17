# app/routes/upload.py
from fastapi import APIRouter, File, UploadFile, HTTPException
from typing import List
from app.functions.Awsbucket_functon import  upload_image_to_s3
import os 
aws_s3_bucket_router = APIRouter(
    prefix="/upload",
    tags=["Upload"],
    responses={404: {"description": "Not found"}},
)

MAX_FILE_SIZE = 5 * 1024 * 1024  # 5 MB

from typing import Optional
ALLOWED_CONTENT_TYPES = ["image/png", "image/jpeg", "image/jpg"]

@aws_s3_bucket_router.post("/upload-image/")
async def upload_image(file: UploadFile = File(...), object_name: Optional[str] = None):
    """
    FastAPI endpoint to upload an image to S3 with type restrictions.

    Parameters:
    - file (UploadFile): The uploaded file.
    - bucket_name (str): S3 bucket name where the image is stored.
    - object_name (Optional[str]): S3 object name for the file.

    Returns:
    - dict: A dictionary containing the file URL.
    """
    # Check if the file is of the allowed types
    if file.content_type not in ALLOWED_CONTENT_TYPES:
        raise HTTPException(status_code=400, detail="Invalid file type. Only PNG, JPG, and JPEG files are allowed.")
    
    # Ensure the object name has the correct extension
    if object_name is None:
        # Get the file extension
        extension = os.path.splitext(file.filename)[-1].lower()
        if extension not in [".jpg", ".jpeg", ".png"]:
            raise HTTPException(status_code=400, detail="Invalid file extension.")
        object_name = f"{os.path.splitext(file.filename)[0]}{extension}"

    try:
        # Call the S3 upload function
        S3_BUCKET_NAME = os.getenv('S3_BUCKET_Name')
        print ("this is s3 bucket name ",S3_BUCKET_NAME)
        file_url = upload_image_to_s3(file, "ai-saas-music", object_name)
        return {"file_url": file_url}
    except HTTPException as http_exc:
        raise http_exc
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"An unexpected error occurred: {str(e)}")