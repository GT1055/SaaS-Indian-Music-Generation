import React from "react";
import cardImage from "../../assets/images/home/music-card2.png";
import kakerImage from "../../assets/images/kakerimage.png";

import LikeIcon from "../../assets/icons/like-icon.png";
import { useNavigate } from "react-router-dom";
const ShadeMusicCard = ({ click }) => {
  const navigate = useNavigate();
  return (
    <div
      onClick={click ? () => navigate("/playlist") : null}
      className="w-[166px] bg-[#FFF] rounded-[15px] p-[10px] cursor-pointer"
    >
      <div className="relative">
        <img src={cardImage} alt="" className="w-[145px]" />
        <div className="absolute -top-[9px] pt-2 rounded-[8px]  bg-opacity-90 flex items-center gap-2 w-fit bg-[#FFF]">
          <img src={kakerImage} alt="" className="w-[22px]" />
          <span className="text-[12px]">kaker Mix</span>
        </div>
      </div>
      <div className="mt-[10px] bg-[#FFF] rounded-[8px] p-3 shadow-music">
        <p className="font-bold medium text-[#2B2B2B]">K-pop</p>
        <p className="small text-[#2B2B2B]">55 Songs</p>
        <div className="mt-2 flex gap-[5px]">
          <div className="w-fit h-[19px] flex items-center justify-center rounded-[5px] bg-[#F4F4F4] px-[6px] py-[5px]">
            <p className="small text-[#2B2B2B] flex items-center justify-center gap-1">
              <span>15</span>
              <img src={LikeIcon} alt="" className="w-[11px]" />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShadeMusicCard;
