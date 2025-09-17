
from typing import List, Optional
from pydantic import BaseModel, EmailStr, Field, model_validator,field_validator
import base64
# from pydantic import BaseModel, Field, validator
from typing import Optional,Any
import datetime
from dotenv import load_dotenv

class Playlist(BaseModel):
    name: str
    description: Optional[str] = None
    
class PlaylistID (BaseModel):
    id: str
    
class add_to_playlist(BaseModel):
     playlist_id: str 
     song_id: str
    
class remove_from_playlist(BaseModel):
    playlist_id: str 
    song_id: str