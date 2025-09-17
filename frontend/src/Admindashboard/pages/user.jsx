/* eslint-disable no-unused-vars */
import CommonTable from "../components/commonTable";

import eyeopen from "../../assets/icons/eye.svg";
import { useNavigate } from "react-router-dom";
import SwitchButton from "../../components/shared/SwitchButton";

const User = () => {
  const navigate = useNavigate();
  const columns = [
    {
      title: "Username",
      dataIndex: "username",
      key: "username",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Songs Created",
      key: "songs",
      dataIndex: "songs",
    },
    {
      title: "Playlists Created",
      key: "playlists",
      dataIndex: "playlists",
    },
    {
      title: "Followers",
      key: "followers",
      dataIndex: "followers",
    },
    {
      title: "Earnings",
      key: "earn",
      dataIndex: "earn",
    },
    {
      title: "Last Active",
      key: "lastview",
      dataIndex: "lastview",
    },
    {
      title: "View",
      key: "view",
      dataIndex: "view",
      render: (text, record) => (
        <img
          src={eyeopen} // Toggle between open/close eye based on isHide state
          alt="view"
          className="w-[24px] h-[24px] cursor-pointer"
          onClick={() => navigate("/admin/user/profile")} // Toggle the isHide state on click
        />
      ),
    },
    {
      title: "Block",
      key: "block",
      dataIndex: "block",
      render: (text) => (
        <>
          <SwitchButton />
        </>
      ),
    },
  ];
  const data = [
    {
      key: "1",
      username: "John Doe",
      email: "john.doe@example.com",
      songs: "34 songs",
      playlists: "12 playlists",
      followers: "1200",
      earn: "$1,500",
      lastview: "1 hr ago",
      block: "action",
    },
    {
      key: "2",
      username: "John Doe",
      email: "john.doe@example.com",
      songs: "34 songs",
      playlists: "12 playlists",
      followers: "1200",
      earn: "$1,500",
      lastview: "1 hr ago",
      block: "action",
    },
    {
      key: "3",
      username: "John Doe",
      email: "john.doe@example.com",
      songs: "34 songs",
      playlists: "12 playlists",
      followers: "1200",
      earn: "$1,500",
      lastview: "1 hr ago",
      block: "action",
    },
    {
      key: "4",
      username: "John Doe",
      email: "john.doe@example.com",
      songs: "34 songs",
      playlists: "12 playlists",
      followers: "1200",
      earn: "$1,500",
      lastview: "1 hr ago",
      view: eyeopen,
      block: "action",
    },
    {
      key: "5",
      username: "John Doe",
      email: "john.doe@example.com",
      songs: "34 songs",
      playlists: "12 playlists",
      followers: "1200",
      earn: "$1,500",
      lastview: "1 hr ago",
      block: "action",
    },
  ];
  return (
    <div>
      <div className="px-2 mb-16">
        <h4 className="small-title text-[32px] mb-8">Active Users</h4>
        <CommonTable columns={columns} data={data} />
      </div>
    </div>
  );
};

export default User;
