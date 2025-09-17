import { useState } from "react";
import ProfileSetting from "../components/profile/profileSetting";
import ProfilePage from "../components/profile/profilePage";

const Profile = () => {
  const [isSetting, SetIsSetting] = useState(false);
  const togglepanel = () => {
    SetIsSetting(!isSetting);
  };
  return (
    <div>
      <div className="p-4 relative pt-20 sm:pt-0">
        {/* add absolute and switch the profile page and profile setting sections  */}
        <div className="absolute top-2 right-2 bg-[#E7E7E7] rounded-[12px] flex gap-2 p-[5px]">
          <button
            onClick={togglepanel}
            className={`text-[16px] font-semibold px-4  text-[#2B2B2B] font-Metropolis ${
              isSetting ? "" : "bg-[#FFF]"
            }`}
          >
            Profile Page
          </button>
          <button
            onClick={togglepanel}
            className={`text-[16px] font-semibold px-4 text-[#2B2B2B] font-Metropolis ${
              isSetting ? "bg-[#FFF]" : ""
            }`}
          >
            Profile Setting
          </button>
        </div>
        {/* if setting then setting mode else page mode initially  */}
        <>{isSetting ? <ProfileSetting /> : <ProfilePage />}</>
      </div>
    </div>
  );
};

export default Profile;
