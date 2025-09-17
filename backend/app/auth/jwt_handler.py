# app/auth/jwt_handler.py

from jose import JWTError, jwt
from datetime import datetime, timedelta
from app.auth.jwt_settings import JWT_SECRET, JWT_ALGORITHM, JWT_EXP_DELTA_SECONDS

def signJWT(user_id: str) -> dict:
    """
    Generates a JWT token for the given user ID.

    Args:
        user_id (str): The unique identifier for the user.

    Returns:
        dict: A dictionary containing the access token and its type.
    """
    payload = {
        "user_id": user_id,
        "exp": datetime.utcnow() + timedelta(seconds=JWT_EXP_DELTA_SECONDS),
        "iat": datetime.utcnow(),
    }
    token = jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)
    return {"access_token": token, "token_type": "bearer"}

# app/auth/jwt_handler.py

def decodeJWT(token: str) -> dict:
    """
    Verifies and decodes the JWT token and returns the payload.

    Args:
        token (str): The JWT token string.

    Returns:
        dict: The payload contained in the token.
    """
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        return payload
    except JWTError:
        return {}



