import React from "react";

const FollowerCard = ({ image }) => {
  return (
    <div className="w-[207px] bg-[#FFF] rounded-[15px] p-2 flex items-center gap-2">
      <div className="w-[77px]">
        <img src={image} alt="" className="w-[full]" />
      </div>
      <div>
        <p className="small-title text-[18px]">Animuse</p>
        <p className="text-[12px]">@animuse</p>
        <p className="mt-1 ">73 followers</p>
      </div>
    </div>
  );
};

export default FollowerCard;
