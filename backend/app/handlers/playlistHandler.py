from pymongo import MongoClient
from pymongo.errors import PyMongoError
import os
from bson import ObjectId
from dotenv import load_dotenv
from typing import Optional, List, Dict

MONGODB_URI = os.getenv("MONGODB_URL", "mongodb://localhost:27017")
client = MongoClient(MONGODB_URI)
db = client["fastapi_db"]  # Replace with your database name


class PlaylistHandlerDB:
    def __init__(self):
        self.playlists_collection = db['playlists']
        self.songs_collection = db['Songs']

    def create_playlist(self, name: str, description: str, user_id: str) -> dict:
        """
        Create a new playlist for a user.
        """
        playlist_data = {
            "name": name,
            "description": description,
            "user_id": user_id,
            "song_ids": [],
        }
        result = self.playlists_collection.insert_one(playlist_data)
        return {"playlistId": str(result.inserted_id)}

    def add_song_to_playlist(self, playlist_id: str, song_id: str) -> dict:
        """
        Add a song to the playlist.
        """
        try:
            result = self.playlists_collection.update_one(
                {"_id": ObjectId(playlist_id)},
                {"$addToSet": {"song_ids": song_id}}  # Ensures no duplicate song_ids
            )
            if result.matched_count == 0:
                raise Exception("Playlist not found")
            return {"message": "Song added to playlist"}
        
        except PyMongoError as e:
            print("Error adding song to playlist:", e)
            raise e

    def remove_song_from_playlist(self, playlist_id: str, song_id: str) -> dict:
        """
        Remove a song from the playlist.
        """
        try:
            result = self.playlists_collection.update_one(
                {"_id": ObjectId(playlist_id)},
                {"$pull": {"song_ids": song_id}}
            )
            if result.matched_count == 0:
                raise Exception("Playlist not found or song not in playlist")
            return {"message": "Song removed from playlist"}
        
        except PyMongoError as e:
            print("Error removing song from playlist:", e)
            raise e

    def get_playlist_with_songs(self, playlist_id: str) -> dict:
        """
        Retrieve a playlist by its ID and fetch all associated songs.
        """
        try:
            # Retrieve the playlist by its ID
            playlist = self.playlists_collection.find_one({"_id": ObjectId(playlist_id)})
            if not playlist:
                raise Exception("Playlist not found")
            
            # Convert the playlist _id and user_id to string for JSON compatibility
            playlist['_id'] = str(playlist['_id'])
            playlist['user_id'] = str(playlist['user_id'])
            
            # Convert each song ID in song_ids to an ObjectId for querying
            song_object_ids = [ObjectId(song_id) for song_id in playlist['song_ids']]
            
            # Query the Songs collection to retrieve the details of each song
            songs_cursor  = list(self.songs_collection.find({"_id": {"$in": song_object_ids}}))
            
            # Convert the _id of each song to a string for JSON compatibility
            songs = [
            {
                "_id": str(song["_id"]),
                "title": song.get("title"),
                "audio_url": song.get("audio_url"),
                "image_url": song.get("image_url"),
                "language": song.get("language"),
                "created_at": song.get("created_at"),
                "tags": song.get("tags"),
                "lyric": song.get("lyric"),
            }
            for song in songs_cursor
        ]
            
            # Add the songs to the playlist response
            playlist['songs'] = songs

            # Print the final playlist data for debugging
            # print("Final Playlist Data:", playlist)

            return playlist
        
        except PyMongoError as e:
            print("Error retrieving playlist or songs:", e)
            raise e
        except Exception as e:
            print("An error occurred:", e)
            raise e
    
    def delete_playlist(self, playlist_id: str) -> dict:
        """
        Delete a playlist by its ID.
        """
        result = self.playlists_collection.delete_one({"_id": ObjectId(playlist_id)})
        if result.deleted_count == 0:
            raise Exception("Playlist not found")
        return {"message": "Playlist deleted"}


    def get_playlist(self,user_id) -> List[Dict]:
        try:
            # Query all playlists in the collection
            playlists_cursor = self.playlists_collection.find({"user_id":ObjectId(user_id)})

            # Convert the _id field and prepare the playlist data
            playlists = [
                {
                    "_id": str(playlist["_id"]),  # Convert ObjectId to string
                    "name": playlist.get("name", ""),
                    "description": playlist.get("description", ""),
                    "user_id": str(playlist.get("user_id", "")),
                    "song_ids": playlist.get("song_ids", []),
                }
                for playlist in playlists_cursor
            ]

            return playlists

        except PyMongoError as e:
            # Log or handle any MongoDB-related errors
            raise 
    
    
    def like_song(self, song_id: str, user_id: str):
            """
            Increments the likes count and adds the user's ID as a dictionary to the liked_by array.
            """
            try:
                result = self.playlists_collection.update_one(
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
            result = self.playlists_collection.update_one(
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
            result = self.playlists_collection.update_one(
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
            result = self.playlists_collection.update_one(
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
            result = self.playlists_collection.update_one(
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

    async def find_all_playlist(self, user_id: str):
        try:
            # Attempt to convert the string to an ObjectId
            try:
                _id = ObjectId(user_id)  # This will raise an exception if the format is invalid
            except Exception as e:
                print(f"Invalid ObjectId format: {user_id} - Error: {e}")
                return None  # Return None or handle invalid id gracefully

            # Fetch all playlists matching the user_id
            playlists_cursor = self.playlists_collection.find({"user_id": _id})
            # print(f"Finding all playlists for user: ",list(playlists_cursor))  # Log the user ID
            
            return list(playlists_cursor)

        except Exception as e:
            print(f"Error in find_all_playlist: {e}")
            return None  # Return None if an unexpected error occurs

PlaylistHandlerDb = PlaylistHandlerDB()