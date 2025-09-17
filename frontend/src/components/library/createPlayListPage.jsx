import { useState } from "react";
import cardImage from "../../assets/images/library/playlistimage.png";
import smallimage from "../../assets/images/library/playlist2.png";
import dots from "../../assets/icons/dots2.svg";
import play from "../../assets/icons/play2.svg";
import link from "../../assets/icons/link-icon.svg";
import Button from "../shared/button";
import { useNavigate } from "react-router-dom";
const CreatePlayListPage = () => {
  const [showDetail, setshowDetails] = useState(false);
  const navigate = useNavigate();
  return (
    <div>
      <div className="p-4">
        <div className="flex gap-4 flex-col md:flex-row">
          <div className="w-[154px] ">
            <img src={cardImage} alt="" className="w-full" />
          </div>
          <div className="flex-1">
            <div className="flex   gap-2 items-center">
              <div className="w-[38px]">
                <img src={smallimage} alt="" className="w-full" />
              </div>
              <p className="small-title text-[18px]">Buzina</p>
            </div>
            <div className="mt-2 flex items-start md:items-center justify-between md:flex-row flex-col gap-3">
              <div>
                <p className="small-title sm:text-[26px] text-[24px]">
                  At the edge of the world
                </p>
              </div>
              <div className="flex items-center gap-2 justify-center relative">
                <button className="text-[14px] font-light font-Metropolis shadow-none bg-white flex items-center gap-2 !flex-row py-[6px]">
                  Public
                  <label className="switch !w-[2.5rem] !h-[1.3rem] ">
                    <input type="checkbox" />

                    <div className="slider"></div>
                    <div className="slider-card slider-card2 !w-[1rem] !h-[1rem] !bottom-[0.1rem]">
                      <div className="slider-card-face slider-card-front"></div>
                      <div className="slider-card-face slider-card-back"></div>
                    </div>
                  </label>
                </button>
                <button
                  onClick={() => setshowDetails(!showDetail)}
                  className="bg-white shadow-none p-1 relative"
                >
                  <img src={dots} alt="" className="w-6" />
                </button>
                {showDetail && (
                  <div className="absolute top-10 right-0 w-[193px] bg-[#FFF] rounded-[15px] p-2">
                    <div className="bg-[#F4F4F4] rounded-[8px] border-[1px] border-solid border-[#E7E7E7] p-2">
                      <input
                        type="text"
                        placeholder="Edit Details"
                        className="bg-transparent small-title text-[14px] font-normal"
                      />
                    </div>
                    <div className="bg-[#F4F4F4] rounded-[8px] border-[1px] border-solid border-[#E7E7E7] p-2 mt-2">
                      <input
                        type="text"
                        placeholder="Move to Trash"
                        className="bg-transparent small-title text-[14px] font-normal"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
            <p className="small-title text-[16px] text-[#2B2B2B] mt-2">
              Add playlist description
            </p>
            <div className="flex items-center justify-end gap-2 mt-4 md:mt-0 ">
              <button className="shadow-none bg-[#FFF] rounded-[8px] p-2 px-3">
                <img src={play} alt="" />
              </button>
              <button className="shadow-none bg-[#FFF] rounded-[8px] p-2 px-3">
                <img src={link} alt="" />
              </button>
            </div>
          </div>
        </div>
        <div className="mt-8">
          <p className="text-center text-[14px]">
            Start your playlist by creating a song or adding an existing song
            from your library.
          </p>
          <div className="mt-4 flex items-center justify-center gap-4 sm:flex-row flex-col">
            <Button
              onClick={() => navigate("/create")}
              text="Create Song"
              className={"btn-secondary px-8 py-4 w-full sm:w-auto"}
            />
            <Button
              onClick={() => navigate("/library")}
              text="Go to Library "
              className={"btn-secondary px-8 py-4 w-full sm:w-auto"}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePlayListPage;
