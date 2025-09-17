/* eslint-disable react/prop-types */
import Image from "../../assets/images/bestfriend.png";
import Dots from "../../assets/icons/dots2.svg";
import Linkcopy from "../../assets/icons/linkcopy.svg";
import DeleteItem from "./deleteItem";
import { Dropdown, Space } from "antd";
import EditDetails from "./editDetails";
import { BiLike } from "react-icons/bi";
import { BiDislike } from "react-icons/bi";
import pause from "../../assets/icons/pause.svg";
import SwitchButton from "../shared/SwitchButton";
import play from "../../assets/icons/play3.svg";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useState } from "react";
// used for dropdown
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

const ListCard = ({ publicbtn, listId, isPlay, setIsPlay }) => {
  const [like, setLike] = useState(false);
  const [disLike, setDisLike] = useState(false);
  const handlePlayPause = (key) => {
    setIsPlay((prevKey) => (prevKey === key ? null : key));
  };
  const handleLinkCopy = () => {
    toast("Link Copied");
  };

  return (
    <div
      className={`w-full  py-[10px] sm:h-[107px] sm:flex-row flex-col gap-4 sm:gap-2 flex sm:items-center  px-2  border-[1px] border-solid hover:border-[#C1018C] rounded-[14px] cursor-pointer ${
        isPlay === listId ? "border-[#C1018C] " : "border-transparent "
      }`}
    >
      <div className="relative">
        <img
          src={Image}
          alt=""
          className="w-full object-cover  sm:w-[65px] sm:h-[87px] h-[250px] rounded-xl sm:rounded-none"
        />
        <button className="text-[12px] font-light font-Metropolis shadow-none bg-white  py-[4px] absolute bottom-[4px] sm:bottom-[2px] left-[4px] sm:left-auto w-fit sm:right-[1px] rounded-[4px] ">
          02:09
        </button>
        {isPlay === listId ? (
          <>
            <button
              onClick={() => listId && handlePlayPause(listId)}
              className="bg-white rounded-full p-2 absolute top-5 left-4 w-8  "
            >
              <img src={pause} alt="" className="w-[20px]" />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => listId && handlePlayPause(listId)}
              className="bg-white rounded-full p-2 absolute top-5 left-4 w-8 "
            >
              <img src={play} alt="" className="w-[20px]" />
            </button>
          </>
        )}
      </div>
      <div className=" flex-1 playlist-menu">
        <div className="flex items-center justify-between w-full">
          <p className="text-[#210B32] text-[18px] font-semibold">
            My Bestfriend
          </p>

          <Dropdown menu={{ items }} trigger={["click"]} className="">
            <a onClick={(e) => e.preventDefault()}>
              <Space>
                <img src={Dots} alt="" className="cursor-pointer" />
              </Space>
            </a>
          </Dropdown>
        </div>
        <p className="text-[#210B32] text-[14px]">
          ambient, space rock, deep emotional ballad
        </p>
        <div className="mt-2 flex items-center justify-between  flex-wrap gap-2">
          <div className="flex items-center gap-2">
            {publicbtn && (
              <button className="text-[14px] font-light font-Metropolis shadow-none bg-white flex items-center gap-2 !flex-row py-[6px]">
                Public
                <SwitchButton />
              </button>
            )}
            <button className="text-[14px] font-light font-Metropolis shadow-none bg-white  py-[8px]">
              Extend
            </button>
          </div>
          <div className="flex items-center gap-2 ">
            <button className="" onClick={() => setLike(!like)}>
              <BiLike size={24} className={`${like ? "fill-green-400" : ""}`} />
            </button>
            <button onClick={() => setDisLike(!disLike)}>
              <BiDislike
                size={24}
                className={`${disLike ? "fill-green-400" : ""}`}
              />
            </button>

            <button onClick={handleLinkCopy}>
              <img src={Linkcopy} alt="" />
            </button>
            <DeleteItem />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListCard;
