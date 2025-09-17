import React from "react";
import { DownOutlined } from "@ant-design/icons";
import { Dropdown, Space } from "antd";
import ShadeMusicCard from "../home/ShadeMusicCard";

import MusicCard from "../home/MusicCard";
import cardImage from "../../assets/images/home/cardImage.png";

const items = [
  {
    label: <p>1</p>,
    key: "0",
  },
  {
    label: <p>2</p>,
    key: "1",
  },

  {
    label: <p>3</p>,
    key: "2",
  },
];

const CardLists = () => {
  return (
    <div className="mt-10">
      {/* title and dropdown  */}
      <div className="flex items-center gap-4">
        <h4 className="small-title text-[24px]">Playlists</h4>
        <div className="bg-[#FFF] p-[5px] rounded-[5px] px-2">
          <Dropdown menu={{ items }} trigger={["click"]}>
            <a onClick={(e) => e.preventDefault()}>
              <Space>
                Top
                <DownOutlined />
              </Space>
            </a>
          </Dropdown>
        </div>
      </div>
      {/* cards  */}
      <div className="flex mt-8 flex-wrap gap-4">
        <ShadeMusicCard click />
        <ShadeMusicCard click />
      </div>
      {/* title and dropdown  */}
      <div className="flex items-center gap-4 mt-10">
        <h4 className="small-title text-[24px]">Tracks</h4>
        <div className="bg-[#FFF] p-[5px] rounded-[5px] px-2">
          <Dropdown menu={{ items }} trigger={["click"]}>
            <a onClick={(e) => e.preventDefault()}>
              <Space>
                Top
                <DownOutlined />
              </Space>
            </a>
          </Dropdown>
        </div>
      </div>
      {/* cards  */}
      <div className="flex mt-8 flex-wrap gap-4">
        <MusicCard image={cardImage} />
        <MusicCard image={cardImage} />
        <MusicCard image={cardImage} />
        <MusicCard image={cardImage} />
        <MusicCard image={cardImage} />
        <MusicCard image={cardImage} />
        <MusicCard image={cardImage} />
        <MusicCard image={cardImage} />
      </div>
    </div>
  );
};

export default CardLists;
