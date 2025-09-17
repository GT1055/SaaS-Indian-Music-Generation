import axios from 'axios';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

function GoogleSignInButton() {
  const navigate = useNavigate();

  useEffect(() => {
    // Load the Google Identity Services script dynamically
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    // Initialize Google Identity Services after the script loads
    script.onload = () => {
      window.google.accounts.id.initialize({
        client_id: import.meta.env.VITE_API_GOOGLE_CLIENTID, // Ensure your Google client ID is here
        callback: handleCredentialResponse,
      });
      window.google.accounts.id.renderButton(
        document.getElementById("signInDiv"),
        { theme: "outline", size: "large" }
      );
    };

    // Clean up the script when the component unmounts
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  // Handle the Google credential response
  const handleCredentialResponse = (response) => {
    console.log("Encoded JWT ID token: " + response.credential);
    
    // Send response.credential (JWT token) to your backend for verification
    axios
      .post(`${import.meta.env.VITE_API_URL}/user/login`, {
        "password": "",
        "email": "",
      })
      .then((res) => {
        console.log("User authenticated successfully", res.data);
        localStorage.setItem('token', response.data.access_token.access_token);
        localStorage.setItem("user_id", res.data.user.id);
        localStorage.setItem("islogin", "true");
        toast.success("Google Sign-In successful!");
        navigate("/");
      })
      .catch((error) => {
        console.error("Google authentication failed", error);
        toast.error("Google Sign-In failed.");
      });
  };

  return <div id="signInDiv"></div>;
}

export default GoogleSignInButton;
