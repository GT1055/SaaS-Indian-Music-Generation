import NotificationImage from "../../assets/images/noti1.png";

const SingleMessage = () => {
  return (
    <div>
      <div
        className="flex gap-2 mt-3 items-center cursor-pointer
        "
      >
        <div className="w-[58px]">
          <img src={NotificationImage} alt="" className="w-[58px] " />
        </div>
        <div className="flex gap-1 ">
          <div className="">
            <p className="font-Metropolis text-[14px] text-[#808080] ">
              <span className="font-Metropolis text-[14px] text-[#2B2B2B] font-semibold">
                Melisa Moss
              </span>{" "}
              like your song
            </p>
            <p className="font-Metropolis text-[14px] text-[#808080]">1m ago</p>
          </div>
          {/* for red dot unread  */}
          <div className="w-5  flex justify-center pt-2 ">
            <div className="w-[10px] h-[10px] rounded-full bg-[#F70000]"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleMessage;
