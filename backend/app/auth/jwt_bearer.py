from fastapi import Request, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from .jwt_handler import decodeJWT
from jose import jwt, JWTError
from dotenv import load_dotenv
import os
load_dotenv()
jwttoken = os.getenv("JWT_SECRET")
class JWTBearer(HTTPBearer):
    def __init__(self, auto_error: bool = True):
        super(JWTBearer, self).__init__(auto_error=auto_error)

    async def __call__(self, request: Request):
        credentials: HTTPAuthorizationCredentials = await super(JWTBearer, self).__call__(request)
        if credentials:
            if not credentials.scheme == "Bearer":
                raise HTTPException(status_code=403, detail="Invalid authentication scheme.")
            try:
                # Decode the JWT token
                payload = jwt.decode(credentials.credentials, jwttoken, algorithms=["HS256"])
                
                # Extract and print `_id` or `user_id` for debugging
                user_id = payload.get("user_id") or payload.get("_id")
                if not user_id:
                    raise HTTPException(status_code=403, detail="User ID not found in token.")
                
                return {"user_id": user_id, "payload": payload}  # Returning both user_id and payload for further use
            except JWTError:
                raise HTTPException(status_code=403, detail="Invalid token or expired token.")
        else:
            raise HTTPException(status_code=403, detail="Invalid authorization code.")

    def verify_jwt(self, jwtoken: str) -> bool:
        isTokenValid = False
        try:
            payload = jwt.decode(jwtoken, self.secret_key, algorithms=["HS256"])
            isTokenValid = True if payload else False
        except JWTError:
            pass
        return isTokenValid
#################################################################################################

# class JWTBearer2(HTTPBearer):
#     def __init__(self, auto_error: bool = True):
#         super(JWTBearer2, self).__init__(auto_error=auto_error)

#     async def __call__(self, request: Request):
#         credentials: HTTPAuthorizationCredentials = await super(JWTBearer2, self).__call__(request)
#         if credentials:
#             if not credentials.scheme == "Bearer":
#                 raise HTTPException(status_code=403, detail="Invalid authentication scheme.")
#             if not self.verify_jwt(credentials.credentials):
#                 raise HTTPException(status_code=403, detail="Invalid token or expired token.")
#             return self.verify_jwt(credentials.credentials)
#         else:
#             raise HTTPException(status_code=403, detail="Invalid authorization code.")
        

#     def verify_jwt(self, jwtoken: str) -> bool:
#         isTokenValid: bool = False
#         try:
#             payload = decodeJWT(jwtoken)
#         except:
#             payload = None
#         if payload:
#             isTokenValid = True
#         return isTokenValid