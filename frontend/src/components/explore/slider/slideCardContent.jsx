import play2 from "../../../assets/icons/play3.svg";
import pause from "../../../assets/icons/pause.svg";
import gif from "../../../assets/images/gifimage.gif";
import { useState } from "react";
const SlideCardContent = () => {
  const [play, setPlay] = useState(false);
  return (
    <div className="absolute  slide-content2 top-0 right-0 p-4 w-[100%] h-[100%] flex items-center justify-center ">
      {play ? (
        <div
          onClick={() => setPlay(!play)}
          className=" rounded-full w-fit p-4 mx-auto mt-20 bg-white "
        >
          <img src={pause} alt="" className=" cursor-pointer" />
        </div>
      ) : (
        <div
          onClick={() => setPlay(!play)}
          className="bg-white rounded-full w-fit p-4 mx-auto mt-20"
        >
          <img src={play2} alt="" className=" cursor-pointer" />
        </div>
      )}

      <div className="mt-20">
        <img src={gif} alt="" />
      </div>
    </div>
  );
};

export default SlideCardContent;
