import React from "react";
import card from "../../assets/images/subscription/card1.png";
import StrokeImage from "../about/strokeImage";
import tik from "../../assets/images/subscription/tik.svg";
import Button from "../shared/button";

const PlanCard = () => {
  return (
    <div
      style={{ boxShadow: "0px 0px 17.657px 0px rgba(0, 0, 0, 0.10) " }}
      className="bg-[#FFF] rounded-[20px] w-[296px] h-[453px] relative p-3"
    >
      <h4 className="small-title text-[18px] absolute top-2 left-4">
        Starter Plan
      </h4>
      <div className="relative ">
        <img src={card} alt="" />
        <h4 className="small-title text-[14px] absolute top-2 right-4">
          Monthly
        </h4>
        <div className="absolute top-8 left-0 w-full p-4">
          <h4 className="text-center small-title text-[34px]">$9.99</h4>
          <StrokeImage />
          <p className="mt-2 small-title text-[14px]">Features:</p>
          <ul className="flex flex-col gap-2 mt-3">
            <li className="flex gap-1 items-start">
              <img src={tik} alt="" />
              <p className="text-[12px] leading-none">
                Generate up to 20 music tracks per month
              </p>
            </li>
            <li className="flex gap-1 items-start">
              <img src={tik} alt="" />
              <p className="text-[12px] leading-none">
                Access to all basic genres and styles
              </p>
            </li>
            <li className="flex gap-1 items-start">
              <img src={tik} alt="" />
              <p className="text-[12px] leading-none">
                Multilingual text-to-music support
              </p>
            </li>
            <li className="flex gap-1 items-start">
              <img src={tik} alt="" />
              <p className="text-[12px] leading-none">
                Standard audio quality downloads
              </p>
            </li>
            <li className="flex gap-1 items-start">
              <img src={tik} alt="" />
              <p className="text-[12px] leading-none">Basic editing tools</p>
            </li>
            <li className="flex gap-1 items-start">
              <img src={tik} alt="" />
              <p className="text-[12px] leading-none">Email support</p>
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

export default PlanCard;
