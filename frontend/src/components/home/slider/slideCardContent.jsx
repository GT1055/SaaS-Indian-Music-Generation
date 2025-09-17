import { useState } from "react";
import kakerImage from "../../../assets/images/kakerimage.png";
import play from "../../../assets/icons/play3.svg";
import pause from "../../../assets/icons/pause.svg";
const SlideCardContent = () => {
  const [isPlay, setIsPlay] = useState(false);
  return (
    <div className="absolute slide-content top-4 right-4 p-4">
      <div className="flex items-center gap-2">
        <img src={kakerImage} alt="" />
        <span>kaker Mix</span>
      </div>
      <p className="mt-6 small-title text-[13px] ">The Drake Equation</p>
      <div className="mt-3 flex items-center justify-between ">
        <div
          onClick={() => setIsPlay(!isPlay)}
          className="bg-[#C1018C] cursor-pointer rounded-full p-2 flex items-center justify-center"
        >
          <img src={isPlay ? pause : play} alt="" className="invert w-4" />
        </div>
        <p className="text-[12px]">00.27/ 02.00</p>
      </div>
      <input
        type="range"
        id="slider"
        name="slider"
        min="0"
        max="100"
        defaultValue="50"
        className=" h-[2px] cursor-pointer mt-2"
      />
      <div className="mt-4 bg-[#FFF] rounded-lg p-2">
        <p className="small-title text-[12px]">Lyrics</p>
        <p className="small-title text-[12px] font-light mt-2">
          Fading in the ticking clock shadow,A dance of dust in twiligh.
        </p>
      </div>
    </div>
  );
};

export default SlideCardContent;
