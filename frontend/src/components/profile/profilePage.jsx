import profile from "../../assets/images/profile/profile2.png";
import Button from "../shared/button";
import { BiLike } from "react-icons/bi";
import { FiUserCheck } from "react-icons/fi";
import { SlUserFollow } from "react-icons/sl";
import play from "../../assets/icons/play2.svg";
import link from "../../assets/icons/link-icon.svg";
import CardLists from "./cardLists";
const ProfilePage = () => {
  return (
    <div>
      {/* top section  */}
      <div className="flex justify-between sm:items-end sm:flex-row flex-col gap-4 ">
        <div className="flex gap-4 sm:items-center flex-col sm:flex-row">
          <div className="w-[154px]">
            <img src={profile} alt="" className="w-[154px]" />
          </div>
          <div>
            <h4 className="text-[24px]">Buzina</h4>
            <p className="text-[16px]">@buzina</p>
            <div className="flex gap-2 mt-2">
              <Button
                text="Likes 150"
                className={
                  "text-[14px] bg-[#FFF] flex gap-1 items-center rounded-[5px]"
                }
                icon={<BiLike />}
              />
              <Button
                text="Followers 20"
                className={
                  "text-[14px] bg-[#FFF] flex gap-1 items-center rounded-[5px]"
                }
                icon={<FiUserCheck />}
              />
            </div>
          </div>
        </div>
        <div className="flex gap-2 ">
          <Button
            text={"Follow"}
            className={"btn-primary flex items-center gap-1 py-[10px] px-4"}
            icon={<SlUserFollow />}
          />
          <Button img={play} className={"bg-[#FFF] px-4"} />
          <Button img={link} className={"bg-[#FFF] px-4"} />
        </div>
      </div>
      {/* playlist cards  */}
      <CardLists />
    </div>
  );
};

export default ProfilePage;
