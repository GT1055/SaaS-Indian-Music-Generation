/* eslint-disable no-unused-vars */
import OverviewCard from "../components/OverviewCard";
import icon from "../../assets/admin/icons/users1.svg";
import icon2 from "../../assets/admin/icons/music1.svg";
import icon3 from "../../assets/admin/icons/playlist1.svg";
import icon4 from "../../assets/admin/icons/paid1.svg";
import icon5 from "../../assets/admin/icons/royal1.svg";
import CommonTable from "../components/commonTable";
import profile from "../../assets/admin/icons/profile.png";
import eyeopen from "../../assets/icons/eye.svg";
import { useNavigate } from "react-router-dom";

import SwitchButton from "../../components/shared/SwitchButton";

const Dashboard = () => {
  const navigate = useNavigate();
  const columns = [
    {
      title: "Profile Picture",
      dataIndex: "profile",
      key: "profile",
      render: (text) => <img src={text} alt="" className="w-[38px] h-38px]" />,
    },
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
      title: "Total Songs Created",
      key: "songs",
      dataIndex: "songs",
    },
    {
      title: "Playlists Created",
      key: "playlists",
      dataIndex: "playlists",
    },
    {
      title: "Earnings:$ Amount Created",
      key: "earn",
      dataIndex: "earn",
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
        <div className="admin-switch">
          <SwitchButton />
        </div>
      ),
    },
  ];
  const data = [
    {
      key: "1",
      profile: profile,
      username: "John Doe",
      email: "john.doe@example.com",
      songs: "34 songs",
      playlists: "12 playlists",
      earn: "$1,500",
      block: "action",
    },
    {
      key: "1",
      profile: profile,
      username: "John Doe",
      email: "john.doe@example.com",
      songs: "34 songs",
      playlists: "12 playlists",
      earn: "$1,500",
      block: "action",
    },
    {
      key: "1",
      profile: profile,
      username: "John Doe",
      email: "john.doe@example.com",
      songs: "34 songs",
      playlists: "12 playlists",
      earn: "$1,500",
      block: "action",
    },
    {
      key: "1",
      profile: profile,
      username: "John Doe",
      email: "john.doe@example.com",
      songs: "34 songs",
      playlists: "12 playlists",
      earn: "$1,500",
      block: "action",
    },
    {
      key: "1",
      profile: profile,
      username: "John Doe",
      email: "john.doe@example.com",
      songs: "34 songs",
      playlists: "12 playlists",
      earn: "$1,500",
      block: "action",
    },
  ];
  return (
    <div>
      <div className="px-2 mb-16">
        <h4 className="small-title text-[32px] ">Overview</h4>
        {/* top cards  */}
        <div
          className="flex mt-8  lg:
        sm:justify-between gap-6 flex-wrap justify-center"
        >
          <OverviewCard
            title={"Total Users"}
            value={"1200"}
            img={icon}
            desc={"Users Management"}
          />
          <OverviewCard
            title={"Total Songs Created"}
            value={"15,500"}
            img={icon2}
            desc={"Songs Management"}
          />
          <OverviewCard
            title={"Playlists Created"}
            value={"6,000"}
            img={icon3}
            desc={"Playlist Management"}
          />
          <OverviewCard
            title={"Total Royalties Paid"}
            value={"85,000"}
            img={icon4}
            desc={"Royalties Management"}
          />
          <OverviewCard
            title={"Pending Royalties "}
            value={"10,000"}
            img={icon5}
            desc={"Royalties Management"}
          />
        </div>
        <div
          className="mt-4 bg-[#FFF] rounded-[20px] p-4 "
          style={{ boxShadow: "0px 0px 17.657px 0px rgba(0, 0, 0, 0.10)" }}
        >
          <h4 className="small-title text-[18px] mb-4">Active Users Table</h4>
          <CommonTable columns={columns} data={data} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
