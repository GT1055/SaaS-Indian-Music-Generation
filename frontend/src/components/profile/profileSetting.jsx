


import { useEffect, useState, useRef } from "react";
import profileupload from "../../assets/images/profile/profileupload.svg";
import Button from "../shared/button";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ProfileSetting = () => {
  // State variables for each field
  const [profileImage, setProfileImage] = useState(null); // Stores the File object
  const [profileImagePreview, setProfileImagePreview] = useState(profileupload); // Stores the preview URL or Base64 string
  const [displayName, setDisplayName] = useState("");
  const [handle, setHandle] = useState("");
  const [description, setDescription] = useState("");
  const [isSaving, setIsSaving] = useState(false); // Loading state
  const navigate = useNavigate();
  // Refs
  const fileInputRef = useRef(null);
  const objectUrlRef = useRef(null); // Ref to store the current object URL

  // Handle image upload
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (file.size <= 10 * 1024 * 1024) { // 10MB size limit
        setProfileImage(file);
        
        // Revoke the previous object URL if it exists
        if (objectUrlRef.current) {
          URL.revokeObjectURL(objectUrlRef.current);
        }

        const previewURL = URL.createObjectURL(file);
        objectUrlRef.current = previewURL; // Store the new object URL
        setProfileImagePreview(previewURL)
      } else {
        alert("File is too large. Please select an image under 10MB.");
      }
      

    }
  };

  // Function to convert a file to a Base64 string


  // Handle form submission (e.g., saving the changes)
  const handleSaveChanges = async () => {
    setIsSaving(true);
    try {
      // Log the current state for debugging
      console.log("Saving profile with data:", {
        profileImage,
        profileImagePreview,
        displayName,
        handle,
        description,
      });
      const token = localStorage.getItem("token"); // Ensure the token is stored securely

      if (!token) {
        throw new Error("Authentication token not found. Please log in again.");
      }

      console.log("Authentication token",profileImage)
      let image = "";
      const formData = new FormData();
      formData.append("file", profileImage);
      formData.append("object_name",displayName)
    
      try {
        const response = await axios.post(
          `${import.meta.env.VITE_API_URL}/upload/upload-image/`,
          formData,
          {
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'multipart/form-data' // Important for file upload
            }
          }
        );
    
        console.log("Response:", response);
        image= response.data.file_url;
      } catch (err) {
        console.log("Error", err);
      }
  


      // Prepare the data payload
      const data = {
        id: localStorage.getItem("id"),
        fullname: displayName,
        handle: handle,
        profile_picture: image ,
        profile_description: description,
        // Conditionally include profile_picture only if base64Image exists
      };

      console.log("Data to be sent:", data);

      // Retrieve the JWT token from localStorage
    
      // Make the POST request using Axios
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/user/reset-account-details`,
        data,
        {
          headers: {
            'Authorization': `Bearer ${token}`, // Include token in the header
            'Content-Type': 'application/json'  // Set the content type
          }
        }
      );

      // Log the successful response
      console.log("Response data:", response.data);

      // Notify the user of the successful save
      // alert("Changes saved successfully!");
    } catch (error) {
      // Log the error for debugging
      console.error("Error while saving changes:", error);

      // Notify the user of the error
      // alert("An error occurred while saving your changes. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  
  useEffect(() => {
    const fetchUserInfo = async () => {
      try {
        const token = localStorage.getItem("token"); // Replace with your actual JWT token
        const userId = localStorage.getItem("id");

        if (!token || !userId) {
          throw new Error("Authentication token or user ID not found.");
        }

       
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/user/get-user-info/${userId}`,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          }
        }
      );

      console.log("Fetched user data:", response.data);
      setDisplayName(response.data.fullname);
      setHandle(response.data.handle);
      setDescription(response.data.profile_description);

      if (response.data.profile_picture) {
        setProfileImagePreview(response.data.profile_picture);
      }

    } catch (error) {
      if (error.response && error.response.data.detail === "Invalid token or expired token.") {
        navigate("/sign-in");
      } else {
        console.error("Error fetching user info:", error);
        alert("Failed to load user information. Please try again later.");
      }
    }

      } catch (error) {
        console.error("Error fetching user info:", error);
         
      }
    };

    fetchUserInfo();

    // Cleanup function to revoke object URLs to prevent memory leaks
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []); // Empty dependency array ensures this runs once on mount

  return (
    <div className="container mx-auto p-4">
      <div>
        <h4 className="uppercase text-2xl">Edit Profile</h4>
        {/* Upload image */}
        <div className="mt-6">
          <div
            className="mt-4 bg-white rounded-lg w-56 p-3 h-48 cursor-pointer"
            onClick={() => fileInputRef.current.click()}
          >
            <div className="border border-dashed border-gray-400 w-full h-full rounded-lg flex items-center justify-center flex-col gap-2">
              <img
                src={
                  profileImagePreview.startsWith('data:') ||
                  profileImagePreview.startsWith('http') ||
                  profileImagePreview.startsWith('blob:')
                    ? profileImagePreview
                    : profileupload
                }
                alt="Profile Upload"
                className="w-full h-full object-contain rounded-20"
              />
              {!profileImage ||!profileImagePreview  && (
                <p className="text-center text-xs">
                  JPEG, PNG, WEBP, BMP <br /> Max 10 MB
                </p>
              )}
            </div>
            <input
              type="file"
              className="hidden"
              ref={fileInputRef}
              accept="image/*"
              onChange={handleImageUpload}
            />
          </div>
          <p className="mt-2 text-sm text-gray-600">
            The image that will be shown on your profile (max 10 MB)
          </p>
        </div>

        {/* Input fields */}
        <div className="mt-8 flex justify-between gap-6 flex-wrap">
          <div className="flex-1 min-w-[250px]">
            <h4 className="text-lg font-semibold">Display Name</h4>
            <div className="mt-2 bg-white border border-gray-300 rounded-md p-4">
              <input
                type="text"
                placeholder="YellowMusicVideo9500"
                className="w-full font-Metropolis text-sm"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
              />
            </div>
            <p className="mt-2 text-sm text-gray-600">
              This is shown on your songs and playlists.
            </p>
          </div>
          <div className="flex-1 min-w-[250px]">
            <h4 className="text-lg font-semibold">Handle</h4>
            <div className="flex bg-white border border-gray-300 rounded-md mt-2 overflow-hidden">
              <div className="p-4 bg-gray-200">@</div>
              <div className="p-4 w-full">
                <input
                  type="text"
                  placeholder="maaz0301"
                  className="w-full font-Metropolis text-sm"
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                />
              </div>
            </div>
            <p className="mt-2 text-sm text-gray-600">
              This is used in your profile URL and can be changed later.
            </p>
          </div>
        </div>

        {/* Profile description */}
        <div className="mt-8">
          <h4 className="text-lg font-semibold">Profile Description</h4>
          <div className="mt-2 bg-white border border-gray-300 rounded-md p-4">
            <textarea
              placeholder="Profile Description"
              className="w-full h-40 font-Metropolis text-sm resize-none"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            ></textarea>
          </div>
          <p className="mt-2 text-sm text-gray-600">
            Describe your musical style in a few words.
          </p>
          <Button
            text={"Save Changes"}
            className={"btn-primary mt-4 px-5 py-2.5"}
            onClick={handleSaveChanges}
            disabled={isSaving}
          />
          {isSaving && <p className="mt-2 text-sm text-gray-600">Saving changes...</p>}
        </div>
      </div>
    </div>
  );
};

export default ProfileSetting;
