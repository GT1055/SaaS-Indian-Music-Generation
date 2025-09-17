/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import { useEffect, useRef, useState } from "react";
import Logo from "../../assets/images/logo1.png";
import profile from "../../assets/images/profile1.png";
import Search from "../../assets/icons/search.svg";

import Button from "../../components/shared/button";
import { useLocation, useNavigate } from "react-router-dom";
import Notification from "./notification";
import songimage from "../../assets/images/serach1.png";
import playlistimage from "../../assets/images/playlist1.png";
import userimage from "../../assets/images/user1.png";
import { BiLike } from "react-icons/bi";
import MobileSideBar from "./MobileSideBar";
import MobileRightBar from "./MobileRightBar";
import axios from "axios";

const Navbar = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showSearch, setShowSearch] = useState(false);
  const [activeTab, setActiveTab] = useState("songs");
  const [activeData, setActiveData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const searchBoxRef = useRef(null);
  const [profileImage, setProfileImage] = useState(null); // Stores the File object
  const [displayName, setDisplayName] = useState("");
  const [handle, setHandle] = useState("");
  const [description, setDescription] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const location = useLocation();
  const isAdmin = location.pathname.includes("admin");

  const songs = [
    {
      id: 1,
      title: "My Bestfriend",
      description: "ambient, space rock",
      image: songimage,
      time: "02:90",
    },
    {
      id: 2,
      title: "Lonely Nights",
      description: "pop, emotional",
      image: songimage,
      time: "03:40",
    },
    {
      id: 3,
      title: "Chill Vibes",
      description: "chillout, relaxing",
      image: songimage,
      time: "04:20",
    },
  ];

  const playlists = [
    {
      id: 1,
      title: "Kpop",
      songs: "55 Songs",
      like: "15",
      image: playlistimage,
    },
    {
      id: 2,
      title: "Pop Hits",
      songs: "56 Songs",
      like: "20",
      image: playlistimage,
    },
    {
      id: 3,
      title: "Rock Anthems",
      songs: "57 Songs",
      like: "30",
      image: playlistimage,
    },
  ];

  const users = [
    {
      id: 1,
      title: "Animuse",
      username: "@animuse",
      followers: "73 followers",
      image: userimage,
    },
    {
      id: 2,
      title: "Bnimuse",
      username: "@bnimuse",
      followers: "74 followers",
      image: userimage,
    },
    {
      id: 3,
      title: "Cninemuse",
      username: "@cninemuse",
      followers: "75 followers",
      image: userimage,
    },
  ];

  useEffect(() => {
    if (activeTab === "songs") {
      setActiveData(songs);
    }
    if (activeTab === "playlists") {
      setActiveData(playlists);
    }
    if (activeTab === "users") {
      setActiveData(users);
    }
  }, [activeTab]);

  useEffect(() => {
    if (searchTerm.trim() !== "") {
      const filtered = activeData.filter((item) =>
        Object.values(item).some(
          (value) =>
            typeof value === "string" &&
            value.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
      setFilteredData(filtered);
    } else {
      setFilteredData(activeData);
    }
  }, [searchTerm, activeData]);

  // Function to handle clicks outside the search box
  const handleClickOutside = (event) => {
    if (searchBoxRef.current && !searchBoxRef.current.contains(event.target)) {
      setShowSearch(false);
    }
  };

  // Use useEffect to add event listener on mount and clean it up on unmount
  useEffect(() => {
    if (showSearch) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showSearch]);

  const showSearchbox = () => {
    setShowSearch(true);
  };

  const navigate = useNavigate();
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
        setProfileImage(response.data.profile_picture);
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
   
  }, []);
  return (
    <nav className="fixed top-0 left-0 w-full bg-[#FFF] sm:h-[88px] z-50 h-[60px]">
      <div className="flex justify-between items-center navbar  lg:px-16 ">
        <div onClick={() => navigate("/")} className="cursor-pointer">
          <img src={Logo} alt="" className="lg:w-[88px] sm:w-[78px] w-[60px]" />
        </div>
        <div
          className="hidden  w-[150px] sm:w-[300px] lg:w-[406px] h-[40px] sm:flex items-center border-[2px] border-solid border-[#C1018C] rounded-[12px] px-[10px] gap-2 relative"
          ref={searchBoxRef}
        >
          <img src={Search} alt="" />
          <div onClick={showSearchbox} className="w-full relative">
            <input
              type="text"
              className="text-[14px] text-[#C1018C] w-full placeholder:text-[#C1018C] font-Metropolis font-semibold"
              placeholder="Search for songs, playlists or users"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          {showSearch && (
            <div
              className="absolute left-0 top-12 bg-[#FFF] w-full p-4 rounded-[14px] h-64 min-w-[300px]"
              style={{ boxShadow: "0px 0px 15.947px 0px rgba(0, 0, 0, 0.10)" }}
            >
              <div className="flex justify-between items-center">
                <p className="small-title medium">Search for...</p>
                <div className="flex gap-2">
                  <Button
                    onClick={() => setActiveTab("songs")}
                    text={"Songs"}
                    className={` px-2 py-3 text-[14px] !shadow-none ${
                      activeTab === "songs" ? "btn-primary" : "btn-secondary"
                    }`}
                  />
                  <Button
                    onClick={() => setActiveTab("playlists")}
                    text={"Playlists"}
                    className={` px-2 py-3 text-[14px] !shadow-none ${
                      activeTab === "playlists"
                        ? "btn-primary"
                        : "btn-secondary"
                    }`}
                  />
                  <Button
                    onClick={() => setActiveTab("users")}
                    text={"Users"}
                    className={` px-2 py-3 text-[14px] !shadow-none ${
                      activeTab === "users" ? "btn-primary" : "btn-secondary"
                    }`}
                  />
                </div>
              </div>
              <div className="mt-4">
                {filteredData.map((data) => (
                  <div
                    key={data.id}
                    className="p-2 relative flex gap-2 items-center mt-1"
                  >
                    <div className="w-[40px]">
                      <img src={data.image} alt="" className="w-full" />
                    </div>
                    <div>
                      <h4 className="small-title medium">{data.title}</h4>
                      <p className="small-title small text-[#210B3] font-medium">
                        {activeTab === "songs"
                          ? data.description
                          : activeTab === "playlists"
                          ? data.songs
                          : data.username}
                      </p>
                    </div>
                    <div
                      className="absolute top-2 right-2 text-[#C1018C] text-[12px] px-1 py-[2px] rounded-sm flex items-center gap-1"
                      style={{ backgroundColor: "rgba(193, 1, 140, 0.20)" }}
                    >
                      {activeTab === "songs" ? (
                        data.time
                      ) : activeTab === "playlists" ? (
                        <>
                          {data.like} <BiLike />
                        </>
                      ) : (
                        data.followers
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <div>
          {isLogin ? (
            <div className="flex items-center sm:gap-2 cursor-pointer">
              <div
                onClick={() => navigate("/profile")}
                className="w-[30px] sm:w-[40px] md:w-[50px] lg:w-[58px] rounded-full overflow-hidden h-[30px] sm:h-[40px] md:h-[50px] lg:h-[58px] "
              >
                <img src={profileImage} alt="" className="w-[100%] h-[100%] object-cover"/>
              </div>
              <div
                onClick={() => navigate("/profile")}
                className="hidden sm:block"
              >
                <p className="small-title medium">{displayName}</p>
                <p className="small-title small font-normal">@{handle}</p>
              </div>
              <div className="lg:ml-2 ">
                <Notification />
              </div>
              {isAdmin ? (
                <></>
              ) : (
                <>
                  <div className="lg:ml-2 showmobile-sidebar">
                    <MobileRightBar />
                  </div>
                </>
              )}
              <div className="lg:ml-2 showmobile-sidebar">
                <MobileSideBar />
              </div>
            </div>
          ) : (
            <Button
              text="Log In"
              className="btn-primary px-[25px] py-[15px] "
              onClick={() => navigate("/sign-in")}
            />
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
