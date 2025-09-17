/* eslint-disable no-unused-vars */
import CommonTable from "../components/commonTable";
import { useState } from "react";

import play from "../../assets/icons/play4.svg";
import pause from "../../assets/icons/pause.svg";
import DeleteItem from "../../components/create/deleteItem";

const Songs = () => {
  const [isPlay, setIsPlay] = useState(null);
  const handlePlayPause = (key) => {
    setIsPlay((prevKey) => (prevKey === key ? null : key));
  };

  const columns = [
    {
      title: "Song Title",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Created By",
      dataIndex: "created",
      key: "created",
    },
    {
      title: "Genre",
      key: "genre",
      dataIndex: "genre",
    },
    {
      title: "Likes",
      key: "likes",
      dataIndex: "likes",
    },
    {
      title: "Royalty Earned",
      key: "earn",
      dataIndex: "earn",
    },
    {
      title: "Creation Date",
      key: "date",
      dataIndex: "date",
    },
    {
      title: "Actions",
      key: "action",
      dataIndex: "action",
      render: (text, record) => (
        <div className="flex items-center gap-4 ">
          <div className="bg-[#F4F4F4] p-2 rounded-full">
            <img
              src={isPlay === record.key ? pause : play} // Toggle between open/close eye based on isHide state
              alt="view"
              className="w-[20px] h-[20px] cursor-pointer"
              onClick={() => handlePlayPause(record.key)}
            />
          </div>
          <DeleteItem />
        </div>
      ),
    },
  ];
  const data = [
    {
      key: "1",
      title: "Sky Dreamers",
      created: "User123",
      genre: "POP",
      likes: "150",
      earn: "$1,500",
      date: "Sep 10, 2024",
      action: "true",
    },
    {
      key: "2",
      title: "Sky Dreamers",
      created: "User123",
      genre: "POP",
      likes: "150",
      earn: "$1,500",
      date: "Sep 10, 2024",
      action: "true",
    },
    {
      key: "3",
      title: "Sky Dreamers",
      created: "User123",
      genre: "POP",
      likes: "150",
      earn: "$1,500",
      date: "Sep 10, 2024",
      action: "true",
    },
    {
      key: "4",
      title: "Sky Dreamers",
      created: "User123",
      genre: "POP",
      likes: "150",
      earn: "$1,500",
      date: "Sep 10, 2024",
      action: "true",
    },
  ];
  return (
    <div>
      <div className="px-2 mb-16">
        <h4 className="small-title text-[32px] mb-8">Recent Songs</h4>
        <CommonTable columns={columns} data={data} />
      </div>
    </div>
  );
};

export default Songs;
