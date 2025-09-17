/* eslint-disable no-unused-vars */
import CommonTable from "../components/commonTable";
import { useState } from "react";

import eyeopen from "../../assets/icons/eye.svg";
import { useNavigate } from "react-router-dom";
import retry from "../../assets/icons/rotate.svg";

const Royalty = () => {
  const navigate = useNavigate();
  const [isRetry, setIsRetry] = useState(null);
  const handleRetry = (key) => {
    setIsRetry((prevKey) => (prevKey === key ? null : key));
  };

  const columns = [
    {
      title: "username",
      dataIndex: "username",
      key: "username",
    },
    {
      title: "Royalty Earned",
      dataIndex: "earned",
      key: "earned",
    },
    {
      title: "Payout Status",
      key: "status",
      dataIndex: "status",
      render: (text) => (
        <div>
          <p
            className={` text-[13px] ${
              text === "Completed"
                ? "text-[#4CE13F]"
                : `${text === "Pending" ? "text-[#F29A2E]" : "text-[#EF0606]"}`
            }`}
          >
            {text}
          </p>
        </div>
      ),
    },
    {
      title: "Payment Date",
      key: "date",
      dataIndex: "date",
    },

    {
      title: "View",
      key: "action",
      dataIndex: "action",
      render: (text, record) => (
        <div className="flex items-center gap-4 ">
          <img
            src={eyeopen} // Toggle between open/close eye based on isHide state
            alt="view"
            className="w-[20px] h-[20px] cursor-pointer"
            onClick={() => navigate("/admin/user/profile")} // Toggle the isHide state on click
          />
        </div>
      ),
    },
    {
      title: "Retry",
      key: "retry",
      dataIndex: "retry",
      render: (text, record) => (
        <div className={``}>
          <img
            src={retry} // Toggle between open/close eye based on isHide state
            alt="view"
            className={`w-[15px] h-[15px] cursor-pointer ${
              isRetry === record.key ? "rotate-90 " : ""
            }`}
            onClick={() => handleRetry(record.key)} // Toggle the isHide state on click
          />
        </div>
      ),
    },
  ];
  const data = [
    {
      key: "1",
      username: "Musicmaster88",
      earned: "User123",
      status: "Completed",
      date: "Sep 10, 2024",
      view: "true",
      retry: "true",
    },
    {
      key: "2",
      username: "Musicmaster88",
      earned: "User123",
      status: "Pending",
      date: "Sep 10, 2024",
      view: "true",
      retry: "true",
    },
    {
      key: "3",
      username: "Musicmaster88",
      earned: "User123",
      status: "Failed",
      date: "Sep 10, 2024",
      view: "true",
      retry: "true",
    },
    {
      key: "4",
      username: "Musicmaster88",
      earned: "User123",
      status: "Completed",
      date: "Sep 10, 2024",
      view: "true",
      retry: "true",
    },
  ];
  return (
    <div>
      <div className="px-2 mb-16">
        <h4 className="small-title text-[32px] mb-8">Royalty Management</h4>
        <CommonTable columns={columns} data={data} />
      </div>
    </div>
  );
};

export default Royalty;
