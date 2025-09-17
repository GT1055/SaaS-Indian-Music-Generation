import TopSlider from "../components/explore/TopSlider";
import image from ".././assets/images/explore/explore1.png";
import sound from "../assets/icons/sound.svg";
import shuffle from ".././assets/icons/shuffle.svg";
import previous from ".././assets/icons/previous.svg";
import play from ".././assets/icons/play3.svg";
import next from ".././assets/icons/next.svg";
import repeat from ".././assets/icons/repeat1.svg";
import CardsSlider from "../components/explore/CardsSlider";
import pause from "../assets/icons/pause.svg";
import { useState } from "react";

const Explore = () => {
  const [isPlay, setIsPlay] = useState(false);
  return (
    <div>
      <div className="p-4 explore-sec">
        {/* top button slider  */}
        <div className="btn-sliders">
          <TopSlider />
        </div>
        {/* center main cards slider  */}
        <div className="mt-8">
          <CardsSlider />
        </div>
        {/* bottom play bar  */}
      </div>
      <div className="mt-8 explore-sec border-[2px] border-solid border-[#2B2B2B33] p-4 rounded-[12px] flex  gap-4 sm:flex-row flex-col">
        {/* left image */}
        <div className=" flex items-center gap-1">
          <div className="w-[67px]">
            <img src={image} alt="" className="w-[full]" />
          </div>
          <div>
            <p className="small-title text-[14px]">My Bestfriend</p>
            <p className="text-[14px] mt-1">Kaker Mix</p>
          </div>
        </div>
        {/* right play status bar  */}
        <div className="border-l-[1px] border-solid border-[#C1018C] pl-3 flex-1 flex flex-col items-center justify-center">
          <div className="flex items-center gap-2 w-full">
            <p className="small-title small font-normal">00:25</p>
            <div className="flex items-center flex-1 ">
              <input
                type="range"
                id="slider"
                name="slider"
                min="0"
                max="100"
                defaultValue="50"
                className="w-full h-[4px] cursor-pointer range-slider"
              />
            </div>
            <p className="small-title small font-normal">02:90</p>
          </div>
          <div className="flex w-full  items-center gap-4 sm:gap-2 mt-4 sm:mt-2 flex-wrap justify-center flex-col sm:flex-row">
            <div className="flex-1 flex items-cenetr justify-center gap-4">
              <button>
                <img src={shuffle} alt="" />
              </button>
              <button>
                <img src={previous} alt="" />
              </button>
              <button
                onClick={() => setIsPlay(!isPlay)}
                className="btn-primary rounded-full p-3"
              >
                <img src={isPlay ? pause : play} alt="" className="invert " />
              </button>
              <button>
                <img src={next} alt="" />
              </button>
              <button>
                <img src={repeat} alt="" />
              </button>
            </div>
            <div className="flex items-center gap-2">
              <div>
                <img src={sound} alt="" />
              </div>
              <div className="flex items-center  ">
                <input
                  type="range"
                  id="slider"
                  name="slider"
                  min="0"
                  max="100"
                  defaultValue="50"
                  className="w-full h-[4px] cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Explore;
