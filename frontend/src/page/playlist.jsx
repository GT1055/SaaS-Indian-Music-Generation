import profile from "../assets/images/profile/profile2.png";
import Button from "../components/shared/button";
import { BiLike } from "react-icons/bi";
import play from "../assets/icons/play2.svg";
import link from "../assets/icons/link-icon.svg";
import profileimage from "../assets/images/profile1.png";
import { BiDislike } from "react-icons/bi";
import PlayListSection from "../components/library/playListSection";

const Playlist = () => {
  return (
    <div>
      <div className="">
        {/* top section  */}
        <div className="flex justify-between md:items-end p-4 flex-col md:flex-row ">
          <div className="flex gap-4 items-start md:flex-row flex-col">
            <div className="w-[154px]">
              <img src={profile} alt="" className="w-[154px]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <img src={profileimage} alt="" className="w-[38px]" />
                <h4 className="text-[18px]">Buzina</h4>
              </div>

              <h4 className="mt-4 small-title text-[26px]">
                At the edge of the world
              </h4>
            </div>
          </div>
          <div>
            <div className="flex gap-4 justify-end">
              <BiLike size={20} />
              <BiDislike size={20} />
            </div>
            <div className="flex gap-2 mt-6">
              <Button img={play} className={"bg-[#FFF] px-4"} />
              <Button img={link} className={"bg-[#FFF] px-4"} />
            </div>
          </div>
        </div>
        {/* playlist cards  */}
        <PlayListSection />
      </div>
    </div>
  );
};

export default Playlist;
