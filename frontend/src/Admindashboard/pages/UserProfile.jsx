import profile from "../../assets/images/profile/profile2.png";
import message from "../../assets/images/profile/usermsg.svg";
import reward from "../../assets/images/profile/rewarduser.svg";
import SwitchButton from "../../components/shared/SwitchButton";
import ProfileDetailCard from "../components/profileDetailCard";
import CommonTable from "../components/commonTable";
const UserProfile = () => {
  const columns = [
    {
      title: "Activity",
      dataIndex: "activity",
      key: "activity",
    },
    {
      title: "Title/Details",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Date/Time",
      key: "date",
      dataIndex: "date",
    },
    {
      title: "Earnings",
      key: "earning",
      dataIndex: "earning",
    },
  ];
  const data = [
    {
      key: "1",
      activity: "Song Created",
      title: `"sky Dreams"`,
      date: "Sep 10, 2024, 12:30 PM",
      earning: "$150",
    },
    {
      key: "2",
      activity: "Song Created",
      title: `"sky Dreams"`,
      date: "Sep 10, 2024, 12:30 PM",
      earning: "$150",
    },
    {
      key: "3",
      activity: "Song Created",
      title: `"sky Dreams"`,
      date: "Sep 10, 2024, 12:30 PM",
      earning: "$150",
    },
    {
      key: "4",
      activity: "Song Created",
      title: `"sky Dreams"`,
      date: "Sep 10, 2024, 12:30 PM",
      earning: "$150",
    },
  ];
  const columnsTwo = [
    {
      title: "Song/Playlists Title",
      dataIndex: "title",
      key: "title",
    },

    {
      title: "Royalty Earned",
      key: "earning",
      dataIndex: "earning",
    },
    {
      title: "Bonus",
      key: "bonus",
      dataIndex: "bonus",
    },
  ];
  const dataTwo = [
    {
      key: "1",
      title: `"sky Dreams"`,
      earning: "$150",
      bonus: "$5",
    },
    {
      key: "1",
      title: `"sky Dreams"`,
      earning: "$150",
    },
    {
      key: "1",
      title: `"sky Dreams"`,
      earning: "$150",
      bonus: "$5",
    },
    {
      key: "1",
      title: `"sky Dreams"`,
      earning: "$150",
    },
  ];
  return (
    <div>
      <div className="px-2">
        <h4 className="small-title text-[32px] mb-8">User Profile </h4>
        {/* top card  */}
        <div
          style={{ boxShadow: "0px 0px 17.657px 0px rgba(0, 0, 0, 0.10)" }}
          className="bg-[#FFF] rounded-[20px] md:pl-16 md:pr-12 pt-8 pb-8 pl-6 pr-6"
        >
          <div className="flex items-start justify-between flex-col md:flex-row gap-8">
            <div className="flex gap-4 items-center">
              <div className="w-[120px] rounded-full h-[120px]">
                <img
                  src={profile}
                  alt=""
                  className="w-full object-cover rounded-full h-full"
                />
              </div>
              <div>
                <h4 className="small-title text-[24px]">Buzina</h4>
                <p className="small-title text-[18px] font-normal">@buzina</p>
              </div>
            </div>
            <div className="flex gap-6 flex-wrap">
              <div className="flex gap-3 items-center">
                <p className="small-title text-[16px]">Send Message</p>
                <img src={message} alt="" className="" />
              </div>
              <div className="flex gap-3 items-center">
                <p className="small-title text-[16px]">Reward user</p>
                <img src={reward} alt="" />
              </div>
              <div className="flex gap-3 items-center">
                <p className="small-title text-[16px]">Block user</p>
                <SwitchButton />
              </div>
            </div>
          </div>
        </div>
        {/* more details card  */}
        <div
          style={{ boxShadow: "0px 0px 17.657px 0px rgba(0, 0, 0, 0.10)" }}
          className="bg-[#FFF] rounded-[20px] md:pl-12 md:pr-12 pt-8 pb-8 mt-6 pl-6 pr-6"
        >
          <div className="flex  items-center  flex-wrap gap-8 gap-y-12 ">
            <ProfileDetailCard
              title={"Email"}
              desc={"musicmaster88@example.com"}
              border={"true"}
            />
            <ProfileDetailCard
              title={"Join Date"}
              desc={"August 20, 2023"}
              border={"true"}
            />
            <ProfileDetailCard
              title={"Account Status"}
              desc={"Active"}
              border={"true"}
            />
            <ProfileDetailCard
              title={"Total Songs Created"}
              desc={"25"}
              border={"true"}
            />
            <ProfileDetailCard title={"Total Plalists Created"} desc={"10"} />
            <ProfileDetailCard title={"Total Royalty Earned"} desc={"$510"} />
          </div>
        </div>
        {/* table section  */}
        <div className="flex justify-between gap-8 mt-8 mb-8 user-profile-table md:flex-row flex-col">
          <div className="flex-1">
            <h4 className="small-title text-[18px] mb-2">
              Recent Activity Section
            </h4>
            <CommonTable columns={columns} data={data} />
          </div>
          <div className="flex-1">
            <h4 className="small-title text-[18px] mb-2">Earnings Overview</h4>
            <CommonTable columns={columnsTwo} data={dataTwo} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
