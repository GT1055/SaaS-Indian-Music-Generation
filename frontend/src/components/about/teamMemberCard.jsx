import React from "react";

const TeamMemberCard = ({ Image, name, title }) => {
  return (
    <div className="  -skew-x-12">
      <div className="bg-[#fff] w-[150px] h-[232px] flex items-end justify-end overflow-hidden rounded-[15px] ">
        <img src={Image} alt="" className=" skew-x-12 h-[211px] w-full" />
      </div>
      <p className="small-title text-[20px] mt-2 ">{name}</p>
      <p className="text-[16px] mt-1">{title}</p>
    </div>
  );
};

export default TeamMemberCard;
