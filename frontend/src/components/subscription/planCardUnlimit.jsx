import React from "react";
import card from "../../assets/images/subscription/card1.png";
import StrokeImage from "../about/strokeImage";
import tik from "../../assets/images/subscription/tik.svg";
import Button from "../shared/button";

const PlanCardUnlimit = () => {
  return (
    <div
      style={{ boxShadow: "0px 0px 17.657px 0px rgba(0, 0, 0, 0.10) " }}
      className="bg-[#FFF] rounded-[20px] w-[296px] h-[453px] relative p-3"
    >
      <h4 className="small-title text-[18px] absolute top-2 left-4">
        Unlimited Plan
      </h4>
      <div className="relative ">
        <img src={card} alt="" />
        <h4 className="small-title text-[14px] absolute top-2 right-4">
          Monthly
        </h4>
        <div className="absolute top-8 left-0 w-full p-4">
          <h4 className="text-center small-title text-[34px]">$49.99</h4>
          <StrokeImage />
          <p className="mt-2 small-title text-[14px]">Features:</p>
          <ul className="flex flex-col gap-2 mt-3">
            <li className="flex gap-1 items-start">
              <img src={tik} alt="" />
              <p className="text-[12px] leading-none">
                Unlimited music track generation
              </p>
            </li>
            <li className="flex gap-1 items-start">
              <img src={tik} alt="" />
              <p className="text-[12px] leading-none">
                Access to all genres, including exclusive styles
              </p>
            </li>
            <li className="flex gap-1 items-start">
              <img src={tik} alt="" />
              <p className="text-[12px] leading-none">
                Multilingual text-to-music support with full customization
              </p>
            </li>
            <li className="flex gap-1 items-start">
              <img src={tik} alt="" />
              <p className="text-[12px] leading-none">
                Studio-quality audio downloads
              </p>
            </li>
            <li className="flex gap-1 items-start">
              <img src={tik} alt="" />
              <p className="text-[12px] leading-none">
                Full suite of editing and mastering tools
              </p>
            </li>
            <li className="flex gap-1 items-start">
              <img src={tik} alt="" />
              <p className="text-[12px] leading-none">
                Priority email and chat support
              </p>
            </li>
            <li className="flex gap-1 items-start">
              <img src={tik} alt="" />
              <p className="text-[12px] leading-none">
                Dedicated account manager
              </p>
            </li>
            <li className="flex gap-1 items-start">
              <img src={tik} alt="" />
              <p className="text-[12px] leading-none">
                Early access to new features and update
              </p>
            </li>
            <li className="flex gap-1 items-start">
              <img src={tik} alt="" />
              <p className="text-[12px] leading-none">Commercial use license</p>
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

export default PlanCardUnlimit;
