from fastapi import APIRouter, HTTPException
from fastapi import APIRouter, HTTPException, Body, Depends,Query
from app.handlers.playlistHandler import PlaylistHandlerDb
from app.handlers.mongodbhandler import mongo_handler
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from app.auth.jwt_bearer import JWTBearer
from app.models.playlist_model import (
    PlaylistID, 
    remove_from_playlist,
    add_to_playlist,
    Playlist
)
from bson import ObjectId

playlist_router = APIRouter( 
    tags=["Playlist"],
    responses={404: {"description": "Not found"}},
    )

def serialize_objectid(cursor):
    if isinstance(cursor, list):
        for item in cursor:
            if isinstance(item, dict) and '_id' in item:
                item['_id'] = str(item['_id'])  # Convert ObjectId to string
    elif isinstance(cursor, dict) and '_id' in cursor:
        cursor['_id'] = str(cursor['_id'])  # Convert ObjectId to string
    return cursor


def is_valid_objectid(id_str: str) -> bool:
    try:
        # Try to create an ObjectId from the string
        ObjectId(id_str)
        return True
    except Exception:
        return False
 # Pass your MongoDB instance here
@playlist_router.post("/playlists/")
async def create_playlist(playlist: Playlist, credentials: HTTPAuthorizationCredentials = Depends(JWTBearer())):
    """
    Create a new playlist.
    """
    try:
        email = credentials.get("user_id")
        print("Getting songs for user:", email)
        user_data = await mongo_handler.check_account_exists(email)
        if not user_data:
            raise HTTPException(status_code=404, detail="User account not found")
        user_id = user_data.get("_id")
        return PlaylistHandlerDb.create_playlist(playlist.name, playlist.description, user_id)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@playlist_router.post("/playlists/{playlist_id}/add_song")
async def add_song_to_playlist(playlist: add_to_playlist, credentials: HTTPAuthorizationCredentials = Depends(JWTBearer())):
    """
    Add a song to a playlist.
    """
    try:
        email = credentials.get("user_id")
        print("Getting songs for user:", email)
        user_data = mongo_handler.check_account_exists(email)
        if not user_data:
            raise HTTPException(status_code=404, detail="User account not found")
        user_id = user_data.get("_id")
        return PlaylistHandlerDb.add_song_to_playlist(playlist.playlist_id, playlist.song_id)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@playlist_router.post("/playlists/{playlist_id}/remove_song")
async def remove_song_from_playlist(playlist: remove_from_playlist, credentials: HTTPAuthorizationCredentials = Depends(JWTBearer())):
    """
    Remove a song from a playlist.
    """
    try:
        email = credentials.get("user_id")
        print("Getting songs for user:", email)
        user_data = await mongo_handler.check_account_exists(email)
        if not user_data:
            raise HTTPException(status_code=404, detail="User account not found")
        user_id = user_data.get("_id")
        return PlaylistHandlerDb.remove_song_from_playlist(playlist.playlist_id, playlist.song_id)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@playlist_router.get("/playlists/{playlist_id}")
async def get_playlist(playlist_id: str, credentials: HTTPAuthorizationCredentials = Depends(JWTBearer())):
    """
    Retrieve a playlist by ID.
    """
    try:
        email = credentials.get("user_id")
        print("Getting songs for user:", email)
        user_data = await  mongo_handler.check_account_exists(email)
        if not user_data:
            raise HTTPException(status_code=404, detail="User account not found")
        songs_cursor = PlaylistHandlerDb.get_playlist_with_songs(playlist_id)
        print("songs_cursor",songs_cursor )
        if songs_cursor:
        # Convert ObjectId to string (if it's an ObjectId)
            songs_cursor["_id"] = str(songs_cursor["_id"])  # Convert ObjectId to string
            songs_cursor["user_id"] = str(songs_cursor.get("user_id", ""))  # Convert user_id ObjectId to string
        
        user = await mongo_handler.check_account_exists_id(songs_cursor["user_id"])  # Use the string representation here too

        if user:  # Simplified user data extraction
            user_data = {k: str(v) if isinstance(v, ObjectId) else v  for k, v in user.items() if k in ["_id", "profile_picture", "profile_description","fullname"]}
        else:
            user_data = {}
        
        
       
        return {"playlist":songs_cursor,"userData":user_data }
    except Exception as e:
        raise HTTPException(status_code=404, detail=str(e))



      
@playlist_router.get("/getplaylist")
async def getplaylist(credentials: HTTPAuthorizationCredentials = Depends(JWTBearer())):
    try:
        email = credentials.get("user_id")
        user_data = await mongo_handler.check_account_exists(email)

        if not user_data:
            raise HTTPException(status_code=404, detail="User account not found")

        user_id = str(user_data.get("_id")) # Get the string representation immediately
        if not user_id:
            raise HTTPException(status_code=404, detail="User _id not found")
        
        songs_cursor = await PlaylistHandlerDb.find_all_playlist(user_id) # Await the async method
        print("Playlist", songs_cursor)

        if songs_cursor:
            for song in songs_cursor:
                song["_id"] = str(song["_id"])
                # You likely want to check if user_id exists in the song document
                if "user_id" in song:
                    song["user_id"] = str(song["user_id"])  


        user = await mongo_handler.check_account_exists_id(user_id)  # Use the string representation here too

        if user:  # Simplified user data extraction
            user_data = {k: str(v) if isinstance(v, ObjectId) else v  for k, v in user.items() if k in ["_id", "profile_picture", "profile_description","fullname"]}
        else:
            user_data = {}

        return {"playlist": songs_cursor, "userData": user_data}

    except Exception as e:
        print(f"An error occurred: {e}")  # Print the full exception for debugging
        raise HTTPException(status_code=500, detail=str(e)) # 500 for internal server error



@playlist_router.delete("/playlists/{playlist_id}")
async def delete_playlist(playlist_id: str, credentials: HTTPAuthorizationCredentials = Depends(JWTBearer())):
    """
    Delete a playlist by ID.
    """
    try:
        email = credentials.get("user_id")
        print("Getting songs for user:", email)
        user_data = await mongo_handler.check_account_exists(email)
        if not user_data:
            raise HTTPException(status_code=404, detail="User account not found")
        user_id = user_data.get("_id")
        return PlaylistHandlerDb.delete_playlist(playlist_id)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    
    
