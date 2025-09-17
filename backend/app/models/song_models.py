
from pydantic import BaseModel, EmailStr, Field, model_validator,field_validator
import base64
# from pydantic import BaseModel, Field, validator
from typing import Optional,Any
import datetime
from dotenv import load_dotenv



load_dotenv() 

class Song(BaseModel):
    SongPrompt: str = Field(...)
    language :str = Field(...)
    make_instrumental :bool = Field(...)
    title: str = Field(...)
    wait_audio:bool = Field(...)
    tags: str = Field(...)
    

class  SongCreate(BaseModel):
    song_prompt: str = Field(...)
    
class SongUpdate(BaseModel): 
    song_prompt: Optional[str] = Field(None)
    
class SongDelete(BaseModel):
    id: str = Field(...)
    
class SongID(BaseModel):
    id: str = Field(...)