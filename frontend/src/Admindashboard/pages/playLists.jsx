/* eslint-disable no-unused-vars */
import CommonTable from "../components/commonTable";

import eyeopen from "../../assets/icons/eye.svg";
import DeleteItem from "../../components/create/deleteItem";
import { useNavigate } from "react-router-dom";

const PlayLists = () => {
  const naviagte = useNavigate();

  const columns = [
    {
      title: "Playlist Title",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Created By",
      dataIndex: "created",
      key: "created",
    },
    {
      title: "No. of Songs",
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
          <img
            src={eyeopen} // Toggle between open/close eye based on isHide state
            alt="view"
            className="w-[20px] h-[20px] cursor-pointer"
            onClick={() => naviagte("/admin/user/profile")} // Toggle the isHide state on click
          />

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
        <h4 className="small-title text-[32px] mb-8">Popular Playlists</h4>
        <CommonTable columns={columns} data={data} />
      </div>
    </div>
  );
};

export default PlayLists;
