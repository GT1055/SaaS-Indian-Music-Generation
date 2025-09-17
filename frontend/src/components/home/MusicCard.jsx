import React from "react";
// import cardImage from '../../assets/images/home/cardImage.png'
import kakerImage from "../../assets/images/kakerimage.png";
import Dots from "../../assets/icons/dots.svg";
import LikeIcon from "../../assets/icons/like-icon.png";
import { Dropdown, Space } from "antd";
import EditDetails from "../create/editDetails";
const items = [
  {
    label: <EditDetails />,
    key: "0",
  },
  {
    label: (
      <div className="bg-[#FFF]  border-[1.5px] border-solid border-[#E7E7E7] p-[10px] rounded-[8px] w-[173px] small-title medium">
        Extend
      </div>
    ),
    key: "1",
  },

  {
    label: (
      <div className="bg-[#FFF]  border-[1.5px] border-solid border-[#E7E7E7] p-[10px] rounded-[8px] w-[173px] small-title medium">
        Add to Playlist
      </div>
    ),
    key: "2",
  },
  {
    label: (
      <div className="bg-[#FFF]  border-[1.5px] border-solid border-[#E7E7E7] p-[10px] rounded-[8px] w-[173px] small-title medium">
        Edit Details
      </div>
    ),
    key: "4",
  },
  {
    type: "divider",
  },
  {
    label: (
      <div className="bg-[#FFF]  border-[1.5px] border-solid border-[#E7E7E7] p-[10px] rounded-[8px] w-[173px] small-title medium">
        Share
      </div>
    ),
    key: "5",
  },
  {
    label: (
      <div className="bg-[#FFF]  border-[1.5px] border-solid border-[#E7E7E7] p-[10px] rounded-[8px] w-[173px] small-title medium">
        Download
      </div>
    ),
    key: "6",
  },
];
const MusicCard = ({ image }) => {
  return (
    <div className="w-[166px] bg-[#FFF] rounded-[15px] p-[10px] ">
      <div className="relative">
        <img src={image} alt="" className="w-[150px]" />
        <div className="absolute -top-[9px] pt-2 rounded-[8px]  bg-opacity-90 flex items-center gap-2 w-fit bg-[#FFF]">
          <img src={kakerImage} alt="" className="w-[22px]" />
          <span className="text-[12px]">kaker Mix</span>
        </div>
        <button className="absolute -top-[2px] -right-1">
          <Dropdown menu={{ items }} trigger={["click"]} className="">
            <a onClick={(e) => e.preventDefault()}>
              <Space>
                <img src={Dots} alt="" className="cursor-pointer" />
              </Space>
            </a>
          </Dropdown>
        </button>
      </div>
      <div className="mt-[10px] bg-[#FFF] rounded-[8px] p-3 shadow-music">
        <p className="font-bold medium text-[#2B2B2B]">Dreams</p>
        <p className="small text-[#2B2B2B]">Experimental 80’s...</p>
        <div className="mt-2 flex gap-[5px]">
          <div className="w-[41px] h-[19px] flex items-center justify-center rounded-[5px] bg-[#F4F4F4] px-[6px] py-[5px]">
            <p className="small text-[#2B2B2B]">02:90</p>
          </div>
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

export default MusicCard;
