import hero1 from "../../assets/images/home/hero1.png";
import herovideo from "../../assets/images/home/hero.mp4";
import play from "../../assets/images/home/play3.png";
import Button from "../shared/button";
import cardimage1 from "../../assets/images/home/heroimage1.png";
import cardimage2 from "../../assets/images/home/heroimage2.png";
import cardimage3 from "../../assets/images/home/heroimage3.png";
import cardimage4 from "../../assets/images/home/heroimage4.png";
import pause from "../../assets/icons/pause.svg";
import { useState } from "react";

const Banner = () => {
  const [isPlay, setIsPlay] = useState(false);
  return (
    <div className="home-banner">
      <div className=" mb-10 relative ">
        {/* <img src={Image} alt="" className="w-full object-cover" /> */}
        <div className="relative z-30">
          <h1 className="text-center text-[50px] sm:text-[80px] md:text-[100px]   lg:text-[128px]  text-[#FFF] uppercase mt-6 produce">
            Produce
          </h1>
          {/* the girl image set as absolute  */}
          <div className="absolute w-full -top-2 md:-top-6 left-0">
            <div className="w-[200px] sm:w-[250px] md:w-[350px] lg:w-[400px]  mx-auto">
              <img src={hero1} alt="" className="w-full" />
            </div>
          </div>
        </div>
        <div className="absolute bg-[#F4F4F4] w-[100%] h-[400px] rounded-[250px] bottom-[200px] z-20 md:block hidden"></div>
        {/* <div className="absolute bg-yellow-300 w-[100%] h-[300px] rounded-[108px] bottom-[200px] z-20 "></div> */}
        <div className="h-[340px] sm:h-[310px] md:h-[335px] lg:h-[340px] flex items-end relative">
          <div className="h-[250px] sm:h-[215px] md:h-[260px] lg:h-[260px]  w-full  hero-video rounded-[30px] relative">
            <video
              src={herovideo}
              autoPlay={true}
              loop
              muted
              // controls={true}
              className="w-[100%] h-full object-cover rounded-[30px]"
            ></video>
            <div className="absolute w-full top-[15px] md:top-[70px] lg:top-[70px] left-0 ">
              <div className="flex items-center justify-center gap-1 sm:pr-16 pr-6 ">
                <p className="text-white text-center font-semibold text-[14px] sm:text-[18px]">
                  Compose Music
                </p>
                <div className="relative  w-[50px] lg:w-[70px]">
                  <div className="absolute -top-12 z-30 text-center">
                    <div className="bg-[#C1018C] p-3 rounded-full md:w-[50px] lg:w-[70px]">
                      <button
                        className="rounded-full bg-white lg:p-4 w-full"
                        onClick={() => setIsPlay(!isPlay)}
                      >
                        <img
                          src={isPlay ? pause : play}
                          alt=""
                          className="lg:w-[20px]  md:w-[14px]"
                        />
                      </button>
                    </div>
                    <p className="text-white text-center mt-1 font-semibold text-[14px] sm:text-[18px]">
                      From
                    </p>
                  </div>
                </div>
                <p className="text-white text-center font-semibold text-[14px] sm:text-[18px]">
                  Your Words
                </p>
              </div>
              <div className="md:mt-16 mt-12">
                <p className="text-white text-center mx-auto w-[90%] md:w-[90%] lg:w-[70%] font-semibold text-[14px] sm:text-[18px]">
                  Ransform text into melodies with our AI-powered generator.
                  Create, customize, and share your unique sound in any
                  language.
                </p>
                <div className="text-center mt-4">
                  <Button
                    text="Generate Now"
                    className={"btn-primary mx-auto px-4 py-3"}
                  />
                </div>
              </div>
            </div>
            {/* card bimage boxes  */}
            {/* card1 */}
            <div className="hero-image-card  p-1 -rotate-6 absolute bg-[#FFF] -top-10  left-2 md:left-8 z-30 sm:block hidden">
              <img src={cardimage1} alt="" className="w-[75px]" />
            </div>
            {/* card2*/}
            <div className="hero-image-card  p-1 -rotate-6 absolute bg-[#FFF] -top-4 0 left-32 z-30 hidden lg:block">
              <img src={cardimage3} alt="" className="w-[75px]" />
            </div>
            {/* card3 */}
            <div className="hero-image-card  p-1 -rotate-6 absolute bg-[#FFF] -top-4 right-32 z-30 hidden lg:block">
              <img src={cardimage2} alt="" className="w-[75px]" />
            </div>
            {/* card4 */}
            <div className="hero-image-card  p-1 -rotate-3 absolute bg-[#FFF] -top-10 right-2 md:right-8 z-30  sm:block hidden">
              <img src={cardimage4} alt="" className="w-[75px]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
