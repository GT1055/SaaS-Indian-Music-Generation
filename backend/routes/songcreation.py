from fastapi import APIRouter, HTTPException, Body, Depends,Query, BackgroundTasks
from app.handlers.mongodbhandler import mongo_handler
from app.auth.jwt_handler import signJWT
from app.auth.jwt_bearer import JWTBearer
from dotenv import load_dotenv
from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from app.handlers.Songmongohandler import song_handler_db 
from app.handlers.mongodbhandler import mongo_handler
from pymongo.errors import PyMongoError
import os
from app.models.song_models import (
    SongCreate,
    SongUpdate, 
    Song,
    SongDelete,

)
import requests
import json
import time 
from bson import ObjectId
from app.functions.Awsbucket_functon import  upload_audio_to_s3
from fastapi import  BackgroundTasks
import aiohttp

song_router =  APIRouter(
    prefix="/song",
    tags=["Songs"],
    responses={404: {"description": "Not found"}},
)
import asyncio

# Helper function to serialize MongoDB documents
def serialize_document(doc: dict) -> dict:
    """
    Convert MongoDB documents with ObjectId into a format that can be serialized to JSON.
    This function ensures all ObjectId fields are converted to strings.
    """
    if isinstance(doc, list):  # If the document is a list, iterate through each item
        return [serialize_document(item) for item in doc]
    elif isinstance(doc, dict):  # If it's a dictionary, iterate over its items
        for key, value in doc.items():
            if isinstance(value, ObjectId):
                doc[key] = str(value)  # Convert ObjectId to string
            elif isinstance(value, (dict, list)):  # Recursively handle nested lists or dicts
                doc[key] = serialize_document(value)
    return doc
# ----------------------------------------------------------------
# Create song with the AI/Ml
# ----------------------------------------------------------------
async def handle_audio_upload_and_update(song_id, original_audio_url, bucket_name):
    # Upload the audio file to S3 and get the S3 URL
    print(bucket_name)
    s3_url = await upload_audio_to_s3(original_audio_url, bucket_name)
    
    # Await song_id if it is coming from an async function
    if asyncio.iscoroutine(song_id):
        song_id = await song_id  # Await here if song_id is a coroutine
    
    # Update the database record with the S3 URL
    if s3_url:
        print(song_id)
        await song_handler_db.update_song(song_id, {"s3_audio_url": s3_url})
        print("Updated song with S3 URL and son g has been created")

def serialize_objectid(obj):
    if isinstance(obj, ObjectId):
        return str(obj)  # Convert ObjectId to string
    return obj  # Return other types as-is

# Recursive function to serialize all values (works for lists and dictionaries)
def serialize_data(data):
    if isinstance(data, list):
        return [serialize_data(item) for item in data]
    elif isinstance(data, dict):
        return {key: serialize_objectid(value) for key, value in data.items()}
    else:
        return data

# When you're preparing the data to return



async def make_request(id):
    url = f"https://api.loveaiapi.com/music/suno/task?task_id={id}"
    api_key = os.getenv('Suno_Ai_Ml_API')
    headers = {
        'Authorization': f'Bearer {api_key}'
    }

    while True:  # Loop indefinitely until we get a valid audio_url
        try:
            async with aiohttp.ClientSession() as session:
                async with session.get(url, headers=headers) as response:
                    if response.status == 200:
                        data = await response.json()
                        print("Response received successfully.")

                        output_data = data.get('output_data', {})
                        print("Output data:", data)

                        # Check if output_data and the required fields are present
                        if not data or not output_data:
                            print("No output data in the response.")
                            await asyncio.sleep(10)  # Wait for 10 seconds before retrying
                            continue  # Retry the request

                        # Check if the message indicates success and data is available
                        if output_data.get('msg') == 'All generated successfully.' and 'data' in output_data:
                            audio_url = output_data['data'][0].get('audio_url')
                            if audio_url and isinstance(audio_url, str) and audio_url.strip():
                                print("Audio URL:", audio_url)
                                return data  # Return the data when a valid audio_url is found
                            else:
                                await asyncio.sleep(10)
                                print("Audio URL is missing or empty. Retrying...")
                        else:
                            await asyncio.sleep(10)
                            print("Response message is not 'All generated successfully'. Retrying...")
                    else:
                        print(f"Error: Received status code {response.status} - {await response.text()}")
                        await asyncio.sleep(10)  # Wait for 10 seconds before retrying
        except Exception as e:
            print(f"Error during request: {str(e)}")
            await asyncio.sleep(10)  # Wait before retrying in case of exception


                
@song_router.post("/create")
async def create_song(song: Song, background_tasks: BackgroundTasks, credentials: HTTPAuthorizationCredentials = Depends(JWTBearer())):
    """
    Creates a new song.
    """
    email = credentials.get("user_id")
    user_data = await mongo_handler.check_account_exists(email)

    # Define API URL and Key
    url = 'https://api.loveaiapi.com/music/suno/generate2'
    api_key = os.getenv('Suno_Ai_Ml_API')  # Replace with actual API key
    print("API Key:", api_key)
    
    headers = {
        'Content-Type': 'application/json',
        'Authorization': f'Bearer {api_key}'  # Assuming Bearer token
    }

    # Prepare the data payload for song creation
    data = {
        "prompt": song.SongPrompt,
        "style": song.tags,
        "title": song.title,
        "instrumental": song.make_instrumental,
        "callback_url": "https://example.com/webhook"
    }

    try:
        # Make request to the API to create the song
        async with aiohttp.ClientSession() as session:
            async with session.post(url, json=data, headers=headers) as response:
                if response.status == 200:
                    print("Song created successfully.")
                    # Extract the song data from the response
                    song_data = await response.json()  # Use 'await' to get the JSON body
                    song_id = song_data.get('task_id')  # Adjust the key based on your API response structure
                    print("Task ID:", song_id)
                else:
                    print(f"Error: Failed to create song, status code {response.status}")
                    raise HTTPException(status_code=response.status, detail="Failed to create song")
        
        # Make the request to retrieve song data
        song_make =await make_request(song_id)

        # Ensure song_make is not None before proceeding
        if not song_make:
            print("Error: No valid data returned from the song generation API.")
            raise HTTPException(status_code=500, detail="No valid data returned from the song generation API")

        response_data = song_make.get('output_data', {})
        print("Response Data:", response_data)  # Debugging output

        # Check if response_data is a dictionary and contains the 'data' key
        if isinstance(response_data, dict):
            saved_songs = []  # List to store the saved song data
            print("Response contains 'data' key, processing songs...")

            # Iterate through the list of songs
            for song_item in response_data.get("data", []):
                print("Processing song:", song_item)  # Print each song item being processed

                # Check if the song_item has the required keys to avoid KeyErrors
                if not all(k in song_item for k in ["title", "prompt", "tags", "audio_url", "image_url"]):
                    print("Missing keys in song_item:", song_item)
                    continue  # Skip to the next song if any key is missing

                # Prepare the song data dictionary with required fields
                song_data = {
                    "user_id": user_data.get("_id"),  # Assuming user data is available
                    "title": song_item.get("title"),
                    "prompt": song_item.get("prompt"),
                    "tags": song_item.get("tags"),
                    "make_instrumental": song.make_instrumental,  # Assuming song object has this
                    "wait_audio": song.wait_audio,  # Assuming song object has this
                    "audio_url": song_item.get("audio_url"),  # Original audio URL from the API
                    "s3_audio_url": None,  # Placeholder for S3 URL (to be filled after upload)
                    "image_url": song_item.get("image_url"),  # Image URL (if needed)
                    "lyric": song_item.get("prompt"),  # Assuming lyrics are part of the song item
                    "language": song.language,  # Assuming song language info
                }

                # Print the song data being prepared
                print("Prepared song data:", song_data)

                try:
                    # Step 1: Insert song data into the database and get the song ID
                    song_id = await song_handler_db.insert_song(song_data)  # Assume this returns the unique ID
                    print("Song successfully created")
                    # Step 2: Upload the audio to S3
                    S3_BUCKET_NAME = os.getenv('S3_BUCKET_Name')
                    print("Songs successfully passed to S3 bucket:", S3_BUCKET_NAME)
                    # Start an asynchronous task for handling the audio upload
                    asyncio.create_task(handle_audio_upload_and_update(song_id, song_item.get("audio_url"), S3_BUCKET_NAME))

                except Exception as e:
                    # Catch any error during DB insertion or audio upload and log it
                    print("Error inserting song or uploading audio:", str(e))

            # Return the list of saved songs if needed
            print("All songs processed. Returning saved songs.")
            return {"message": "Song is created successfully"}

        else:
            print("Error: Unexpected response format. Expected a dictionary with 'data' key but got:", type(response_data))
            raise HTTPException(status_code=500, detail="Unexpected response format")

    except Exception as e:
        print("Error during song creation:", str(e))
        raise HTTPException(status_code=500, detail=f"Error during song creation: {str(e)}")

    

@song_router.delete("/delete")
async def delete_song(Song: SongDelete, credentials: HTTPAuthorizationCredentials = Depends(JWTBearer())):
    try:
        
        email = credentials.get("user_id")  
        print("Deleting song for user:", email)
        user_data = await mongo_handler.check_account_exists(email)
        if not user_data:
            raise HTTPException(status_code=404, detail="User account not found")

        try:
            print ("Checking Song_id", Song.id)
            result = song_handler_db.delete_song(Song.id)
            if result.deleted_count == 0:
                raise HTTPException(status_code=404, detail=f"No song found with ID '{Song.id}'")
            
            print("Song deleted successfully:",result)
            return {"message": "Song deleted successfully"}
        
        except PyMongoError as e:
            print("Error deleting song:", e)
            raise HTTPException(status_code=500, detail="An error occurred while deleting the song")
        
    except HTTPException as e:
        # Catch any custom HTTP exceptions raised in the deletion process
        raise e
    except Exception as e:
        # Catch any general exceptions and raise HTTPException
        raise HTTPException(status_code=500, detail=f"Request failed: {str(e)}")



# ----------------------------------------------------------------
# Lyrics Generator 
# ----------------------------------------------------------------
async def LyricsGenerator(userinput):
    # API URL
    url = "https://api.loveaiapi.com/text/chat"
    print("Lyrics Generator: Preparing request",userinput)

    # Create the prompt for the song
    prompt = f"""
Create a song based on the following user input: {userinput}. Return the following only. Do not add anything:

1. Title (Song title)
2. Lyrics (Full song including Verse(s), Chorus, and Bridge in English Roman for South Asian language, e.g., Punjabi, Hindi, Urdu, etc.)
3. Tags (Relevant tags e.g "Pop", "Acoustic", "Rock", etc.)

Please structure your response exactly like this in string format that can be parseable to json:

{{
"title": "[Song Title]",
"lyrics": "[Full lyrics with Verse(s), Chorus, and Bridge in English Roman]",
"tags": ["tag1", "tag2", "tag3"]  (e.g. "Pop", "Romantic", "Love Song")
}}
"""

    # Create the payload for the API request
    payload = json.dumps({
        "model": "openai/gpt-4",
        "messages": [
            {
                "role": "user",
                "content": prompt
            }
        ]
    })

    api_key = os.getenv('Suno_Ai_Ml_API')  # Ensure your API key is correctly set
    headers = {
        'Authorization': f'Bearer {api_key}'
    }

    print("Lyrics Generator: Sending request to API")
    
    try:
        # Make the API request
        response = requests.post(url, headers=headers, data=payload)
        
        # Log raw response for debugging
        print("Raw Response from API:", response.text)

        # Check if the request was successful
        if response.status_code == 200:
            try:
                # Parse the response JSON
                response_data = response.json()

                # Ensure the expected structure is there
                if "choices" in response_data and len(response_data["choices"]) > 0:
                    # Extract the message content
                    message_content = response_data["choices"][0]["message"].get("content", None)
                    print("message_content:",message_content )
                    # Ensure the 'content' is not None and contains the correct format
                    if message_content:
                        return message_content
                            
                    else:
                        print("No content found in the response.")
                        return None
                else:
                    print("No song lyrics found in the response.")
                    return None
            except json.JSONDecodeError:
                print("Failed to parse JSON response.")
                return None
        else:
            print(f"Error: {response.status_code}, {response.text}")
            return None

    except Exception as e:
        print(f"Request failed: {str(e)}")
        return None


@song_router.post("/lyrics")
async def song_lyrics(prompt: str, credentials: HTTPAuthorizationCredentials = Depends(JWTBearer())):
    """
    Endpoint to generate song lyrics based on a prompt.
    This forwards the prompt to an external API to get the generated lyrics.
    """
    try:
        # Check for user credentials
        email = credentials.get("user_id")
        print(f"Generating lyrics for user: {email}")

        # Call the Lyrics Generator function to get lyrics
        response = await LyricsGenerator(prompt)
        
        # Check if the response is valid
        if not response:
            raise HTTPException(status_code=500, detail="Failed to generate lyrics. No valid response from API.")

        return {"lyrics": response}

    except Exception as e:
        # Handle and report any exceptions
        print("Error generating lyrics:", str(e))
        raise HTTPException(status_code=500, detail=f"Request failed: {str(e)}")




@song_router.get("/")
async def get_songs(credentials: HTTPAuthorizationCredentials = Depends(JWTBearer())):
    try:
        email = credentials.get("user_id")
        print("Getting songs for user:", email)
        
        # Retrieve user data
        user_data = await mongo_handler.check_account_exists(email)
        if not user_data:
            raise HTTPException(status_code=404, detail="User account not found")
        
        print("User account", user_data.get("_id"))
        
        # Find all songs for the user
        songs_cursor = await song_handler_db.find_all_songs(user_data.get("_id"))
        # print ("Songs for user", songs_cursor)
        # Serialize each song document
        songs = [serialize_document(song) for song in songs_cursor]
        print("Serialized Songs:", len(songs))
        
        # Return the response
        return {"songs": songs}
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Request failed: {str(e)}")



    
@song_router.post("/songs/{song_id}/like")
async def like_song(song_id: str,credentials: HTTPAuthorizationCredentials = Depends(JWTBearer())):
    """
    Endpoint to like a song by ID and add the user to liked_by.
    """
    try:
        email = credentials.get("user_id")
        print("Getting songs for user:", email)
        user_data = await mongo_handler.check_account_exists(email)
        if not user_data:
            raise HTTPException(status_code=404, detail="User account not found")
        user_id = user_data.get("_id")
        like = song_handler_db.like_song(song_id, user_id)
        return {'like': like, "message" : "Song is liked"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))




@song_router.post("/songs/{song_id}/unlike")
async def unlike_song(song_id: str,credentials: HTTPAuthorizationCredentials = Depends(JWTBearer())):
    """
    Endpoint to unlike a song by ID and remove the user from liked_by.
    """
    try:
        email = credentials.get("user_id")
        print("Getting songs for user:", email)
        user_data =await mongo_handler.check_account_exists(email)
        if not user_data:
            raise HTTPException(status_code=404, detail="User account not found")
        user_id = user_data.get("_id")
        return song_handler_db.unlike_song(song_id, user_id)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))




@song_router.post("/songs/{song_id}/dislike")
async def dislike_song(song_id: str, credentials: HTTPAuthorizationCredentials = Depends(JWTBearer())):
    """
    Endpoint to dislike a song by ID and add the user to disliked_by.
    """
    try:
        email = credentials.get("user_id")
        print("Getting songs for user:", email)
        user_data = await mongo_handler.check_account_exists(email)
        if not user_data:
            raise HTTPException(status_code=404, detail="User account not found")
        user_id = user_data.get("_id")
        return song_handler_db.dislike_song(song_id, user_id)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))




@song_router.post("/songs/{song_id}/undislike")
async def undislike_song(song_id: str, credentials: HTTPAuthorizationCredentials = Depends(JWTBearer())):
    """
    Endpoint to undislike a song by ID and remove the user from disliked_by.
    """
    try:
        email = credentials.get("user_id")
        print("Getting songs for user:", email)
        user_data = await mongo_handler.check_account_exists(email)
        if not user_data:
            raise HTTPException(status_code=404, detail="User account not found")
        user_id = user_data.get("_id")
        return song_handler_db.undislike_song(song_id, user_id)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    
    
@song_router.post("/songs/{song_id}/Public_song")
async def Public_song(
    song_id: str, 
    credentials: HTTPAuthorizationCredentials = Depends(JWTBearer()), 
    is_public: bool = Query(False)
):
    """
    Endpoint to undislike a song by ID and remove the user from disliked_by.
    Optionally make the action public.
    """
    try:
        # Get the email (user_id) from the JWT token
        email = credentials.get("user_id")
        print("Getting songs for user:", email)
        
        # Check if the user exists in the database
        user_data = await mongo_handler.check_account_exists(email)
        if not user_data:
            raise HTTPException(status_code=404, detail="User account not found")

        # Call the song handler's undislike function, passing the song_id, user_id, and is_public
        result = song_handler_db.Public_song(song_id, is_public)
        
        # Return a success response
        return result
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))