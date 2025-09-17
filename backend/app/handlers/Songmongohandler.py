from pymongo import MongoClient
from pymongo.errors import PyMongoError
import os
from bson import ObjectId
from dotenv import load_dotenv
from typing import Optional, List
from datetime import datetime

MONGODB_URI = os.getenv("MONGODB_URL", "mongodb://localhost:27017")
client = MongoClient(MONGODB_URI)
db = client["fastapi_db"]  # Replace with your database name
users_collection = db["Songs"]


def serialize_document(self, doc: dict) -> dict:
    """
    Convert MongoDB documents with ObjectId into a format that can be serialized to JSON.
    This function ensures all ObjectId fields are converted to strings.
    """
    if isinstance(doc, list):  # If the document is a list, iterate through each item
        return [self.serialize_document(item) for item in doc]
    elif isinstance(doc, dict):  # If it's a dictionary, iterate over its items
        for key, value in doc.items():
            if isinstance(value, ObjectId):
                doc[key] = str(value)  # Convert ObjectId to string
            elif isinstance(value, (dict, list)):  # Recursively handle nested lists or dicts
                doc[key] = self.serialize_document(value)
    return doc


class SongDatabase:
    async def update_song(self, song_id: str, updates: dict):
        """
        Updates a song document in the database using its unique ID.

        :param song_id: The unique ID of the song to update (as a string).
        :param updates: A dictionary of fields to update (e.g., {"s3_audio_url": "<new_s3_url>"}).
        """
        try:
            # Convert song_id to ObjectId and update the document
            result = users_collection.update_one(
                {"_id": ObjectId(song_id)},  # Query by ObjectId
                {"$set": updates}            # Apply updates
            )
            if result.matched_count == 0:
                raise Exception(f"No song found with ID '{song_id}'")
            print("Song updated successfully:", result.modified_count)
        
        except PyMongoError as e:
            print("Error updating song:", e)
            raise e

    def find_song(self, title: str):
        try:
            song = users_collection.find_one({"title": title})
            if not song:
                print(f"No song found with title '{title}'")
                return None
            return song
        
        except PyMongoError as e:
            print("Error finding song:", e)
            raise e

    async def insert_song(self, song_data: dict) :
        try:
            song_data['created_at'] = datetime.utcnow() # Use UTC time for consistency
            print ("Creating new song document", song_data)
            result = users_collection.insert_one(song_data)
            print("Song inserted with ID:", result.inserted_id)
            inserted_id = str(result.inserted_id)
            return inserted_id
        
        except PyMongoError as e:
            print("Error inserting song:", e)
            raise e

    def delete_song(self, song_id: str ) :
        try:
           print("Deleting song:", song_id)
           result = users_collection.delete_one({"_id":  ObjectId(song_id)})
           print("Deletion Result:", result)
            
           if result.deleted_count == 0:
            raise Exception(f"No song found with ID '{song_id}' to delete")
            
           print("Song deleted successfully.")
           return result
        
        except PyMongoError as e:
            print("Error deleting song:", e)
            raise e

    async def find_all_songs(self, id: str) -> List[dict]:
        try:
            print("Finding all songs", id)
            # Query the collection and get a cursor
            songs_cursor = users_collection.find({"user_id": ObjectId(id)})
            
            # Convert the cursor to a list
            songs = [song for song in songs_cursor]
            
            print("Songs found:", len(songs))
            return songs
        
        except PyMongoError as e:
            print("Error finding songs:", e)
            raise e
           
    def like_song(self, song_id: str, user_id: str):
        """
        Increments the likes count and adds the user's ID as a dictionary to the liked_by array.
        """
        try:
            result = users_collection.update_one(
                {"_id": ObjectId(song_id), "liked_by.id": {"$ne": user_id}},  # Ensure user hasn't already liked
                {"$inc": {"likes": 1}, "$addToSet": {"liked_by": {"id": user_id}}}
            )
            
            if result.matched_count == 0:
                raise Exception(f"No song found with ID '{song_id}' or already liked by this user.")
            
            print("Song liked successfully:", result.modified_count)
            return {"message": "Song liked successfully", "modified_count": result.modified_count}
        
        except PyMongoError as e:
            print("Error liking song:", e)
            raise e

    def unlike_song(self, song_id: str, user_id: str):
        """
        Decrements the likes count and removes the user's ID from the liked_by array if present.
        """
        try:
            result = users_collection.update_one(
                {"_id": ObjectId(song_id), "liked_by.id": user_id},  # Ensure user has liked before unliking
                {"$inc": {"likes": -1}, "$pull": {"liked_by": {"id": user_id}}}
            )
            
            if result.matched_count == 0:
                raise Exception(f"No song found with ID '{song_id}' or not liked by this user.")
            
            print("Song unliked successfully:", result.modified_count)
            return {"message": "Song unliked successfully", "modified_count": result.modified_count}
        
        except PyMongoError as e:
            print("Error unliking song:", e)
            raise e
    
    def dislike_song(self, song_id: str, user_id: str):
        """
        Increments the dislikes count and adds the user's ID as a dictionary to the disliked_by array.
        """
        try:
            result = users_collection.update_one(
                {"_id": ObjectId(song_id), "disliked_by.id": {"$ne": user_id}},  # Ensure user hasn't already disliked
                {"$inc": {"dislikes": 1}, "$addToSet": {"disliked_by": {"id": user_id}}}
            )
            
            if result.matched_count == 0:
                raise Exception(f"No song found with ID '{song_id}' or already disliked by this user.")
            
            print("Song disliked successfully:", result.modified_count)
            return {"message": "Song disliked successfully", "modified_count": result.modified_count}
        
        except PyMongoError as e:
            print("Error disliking song:", e)
            raise e

    def undislike_song(self, song_id: str, user_id: str):
        """
        Decrements the dislikes count and removes the user's ID from the disliked_by array if present.
        """
        try:
            result = users_collection.update_one(
                {"_id": ObjectId(song_id), "disliked_by.id": user_id},  # Ensure user has disliked before undisliking
                {"$inc": {"dislikes": -1}, "$pull": {"disliked_by": {"id": user_id}}}
            )
            
            if result.matched_count == 0:
                raise Exception(f"No song found with ID '{song_id}' or not disliked by this user.")
            
            print("Song undisliked successfully:", result.modified_count)
            return {"message": "Song undisliked successfully", "modified_count": result.modified_count}
        
        except PyMongoError as e:
            print("Error undisliking song:", e)
            raise e
    
    def Public_song(self, song_id: str, is_public: bool = False):
        """
        Decrements the dislikes count and removes the user's ID from the disliked_by array if present.
        Optionally makes the action public (setting a 'public' field).
        """
        try:
            print(song_id,is_public)
            # Update the song document
            result = users_collection.update_one(
                {"_id": ObjectId(song_id)},  # Find document by _id, song_id needs to be converted to ObjectId
                {
                    "$set": {"public": is_public}  # Update the 'public' field with the value of is_public
                }
            )

            # Check if the song exists and the user has disliked it
            

            print("Song public successfully:", result)
            
            # Return success message with modification count
            return {"message": "successfully implemented"}

        except PyMongoError as e:
            print("Error undisliking song:", e)
            raise e

song_handler_db = SongDatabase()