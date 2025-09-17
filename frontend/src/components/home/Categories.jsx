/* eslint-disable react/prop-types */
import { useRef } from "react";
import Slider from "react-slick";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";
import ImageCard from "./ImageCard";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useNavigate } from "react-router-dom";

const Categories = () => {
  const sliderRef = useRef(null); // Reference for the slider
  const navigate = useNavigate();

  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 5.5, // Adjust this number based on how many cards you want to show
    slidesToScroll: 1,
    arrows: false, // Hide default arrows
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
          infinite: true,
        },
      },
      {
        breakpoint: 900,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
        },
      },

      {
        breakpoint: 700,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const handlePrev = () => {
    sliderRef.current.slickPrev();
  };

  const handleNext = () => {
    sliderRef.current.slickNext();
  };

  return (
    <div className="mt-6">
      <h4 className="">Categories</h4>

      {/* Slider Component */}
      <Slider ref={sliderRef} {...settings} className="mt-8">
        <ImageCard />
        <ImageCard />
        <ImageCard />
        <ImageCard />
        <ImageCard />
        <ImageCard />
      </Slider>
      {/* Navigation Buttons */}
      <div className="mt-8 flex items-center justify-end">
        <div className="flex-1 items-center justify-center">
          <button className="mx-auto" onClick={() => navigate("/playlist")}>
            <p>see more</p>
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            className="w-10 h-10 border-[1px] border-solid border-[#808080] rounded-full text-[#808080]"
          >
            <FaAngleLeft />
          </button>
          <button
            onClick={handleNext}
            className="w-10 h-10 border-[1px] border-solid border-[#808080] rounded-full text-[#808080]"
          >
            <FaAngleRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Categories;
