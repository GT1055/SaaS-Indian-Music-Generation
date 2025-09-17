
from fastapi import HTTPException
from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail
import os
from dotenv import load_dotenv
import requests

load_dotenv()
SENDGRID_API_KEY = os.getenv("SENDGRID_API_KEY")
SENDER_EMAIL = os.getenv("SENDER_EMAIL")

def send_email(to_email, subject, message):
    try:
        """
        Sends an email using SendGrid API.
        """
        print (SENDGRID_API_KEY , SENDER_EMAIL, subject , message)
        url = "https://api.sendgrid.com/v3/mail/send"
        headers = {
                "Authorization": f"Bearer {SENDGRID_API_KEY}",
                "Content-Type": "application/json"
            }

        data = {
                "personalizations": [{
                    "to": [{"email": to_email}],
                    "subject": subject
                }],
                "from": {"email": SENDER_EMAIL},
                "content": [{"type": "text/plain", "value": message}]
            }

        response = requests.post(url, headers=headers, json=data)
        print(response.status_code, response.text)
    except Exception as e:
        print(f"Email sending error: {e}")
