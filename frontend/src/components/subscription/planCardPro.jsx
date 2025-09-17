import React from "react";
import card from "../../assets/images/subscription/card2.png";
import StrokeImage from "../about/strokeImage";
import tik from "../../assets/images/subscription/tik2.png";
import Button from "../shared/button";

const PlanCardPro = () => {
  return (
    <div
      style={{ boxShadow: "0px 0px 17.657px 0px rgba(0, 0, 0, 0.10) " }}
      className="bg-[#FFF] rounded-[20px] w-[296px] h-[453px] relative p-3"
    >
      <h4 className="small-title text-[18px] absolute top-2 left-4">
        Pro Plan
      </h4>
      <div className="relative ">
        <img src={card} alt="" />
        <h4 className="small-title text-[14px] absolute top-2 right-4 text-[#FFF]">
          Monthly
        </h4>
        <div className="absolute top-8 left-0 w-full p-4">
          <h4 className="text-center small-title text-[34px] text-[#FFF]">
            $49.99
          </h4>
          <StrokeImage />
          <p className="mt-2 small-title text-[14px] text-[#FFF]">Features:</p>
          <ul className="flex flex-col gap-2 mt-3 ">
            <li className="flex gap-1 items-start">
              <img src={tik} alt="" />
              <p className="text-[12px] leading-none text-[#FFF]">
                Generate up to 100 music tracks per month
              </p>
            </li>
            <li className="flex gap-1 items-start">
              <img src={tik} alt="" />
              <p className="text-[12px] leading-none text-[#FFF]">
                Access to premium genres and styles
              </p>
            </li>
            <li className="flex gap-1 items-start">
              <img src={tik} alt="" />
              <p className="text-[12px] leading-none text-[#FFF]">
                Multilingual text-to-music support with advanced language
                options
              </p>
            </li>
            <li className="flex gap-1 items-start">
              <img src={tik} alt="" />
              <p className="text-[12px] leading-none text-[#FFF]">
                High-quality audio downloads (e.g., WAV, FLAC)
              </p>
            </li>
            <li className="flex gap-1 items-start">
              <img src={tik} alt="" />
              <p className="text-[12px] leading-none text-[#FFF]">
                Advanced editing and customization tools
              </p>
            </li>
            <li className="flex gap-1 items-start">
              <img src={tik} alt="" />
              <p className="text-[12px] leading-none text-[#FFF]">
                Priority email support
              </p>
            </li>
            <li className="flex gap-1 items-start">
              <img src={tik} alt="" />
              <p className="text-[12px] leading-none text-[#FFF]">
                Ability to save and organize tracks in personal library
              </p>
            </li>
          </ul>
        </div>
      </div>
      <Button
        text="Subscribe"
        className={
          "btn-primary px-6 py-[10px] absolute left-4 bottom-2 !shadow-none"
        }
      />
    </div>
  );
};

export default PlanCardPro;
