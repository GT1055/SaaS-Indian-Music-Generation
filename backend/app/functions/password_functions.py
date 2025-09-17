# app/functions/password_functions.py

from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def hashed_password(password: str) -> str:
    """
    Hashes a plaintext password.
    
    Args:
        password (str): The plaintext password.
    
    Returns:
        str: The hashed password.
    """
    return pwd_context.hash(password)

def checked_password(plain_password: str, hashed_password: str) -> bool:
    """
    Verifies a plaintext password against a hashed password.
    
    Args:
        plain_password (str): The plaintext password.
        hashed_password (str): The hashed password.
    
    Returns:
        bool: True if the password matches, else False.
    """
    return pwd_context.verify(plain_password, hashed_password)
