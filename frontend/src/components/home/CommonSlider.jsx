/* eslint-disable react/prop-types */
import { useRef } from "react";
import Slider from "react-slick";
import MusicCard from "./MusicCard";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

const CommonSlider = ({ title, images }) => {
  const sliderRef = useRef(null); // Create a ref for the slider
  const navigate = useNavigate();

  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    initialSlide: 0,
    slidesToShow: 6, // Customize this number based on how many cards you want to show
    slidesToScroll: 1,
    arrows: false, // Arrows are handled manually below the slider
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 900,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 700,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },

      {
        breakpoint: 650,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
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
      <h4 className="">{title}</h4>

      {/* The Slider component */}
      <Slider ref={sliderRef} {...settings} className="mt-8  justify-center   ">
        {images.map((image) => (
          <MusicCard key={image.id} image={image.image} />
        ))}
      </Slider>

      <div className=" mt-8 flex items-center justify-between">
        {/* "See More" button */}
        <div className=" flex items-center justify-center  flex-1">
          <div className="flex-1 items-center justify-center">
            <button className="mx-auto" onClick={() => navigate("/playlist")}>
              <p>see more</p>
            </button>
          </div>
        </div>
        {/* Next and Prev buttons below the slider */}
        <div className=" flex items-center  gap-2">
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

export default CommonSlider;

// import React from 'react'
// import MusicCard from './MusicCard'

// import { FaAngleLeft,FaAngleRight } from "react-icons/fa6";

// const CommonSlider = ({title,images}) => {

//   return (
//     <div className='mt-6 '>
//          <h4>{title}</h4>

//          <div className='mt-8 flex flex-wrap gap-[15px]'>

//            {images.map((image)=>(
//              <MusicCard key={image.id} image={image.image}/>

//            ))}
//          </div>
//          <div className="mt-8 flex items-center justify-end">
//           <div className='flex-1 items-center justify-center '>
//             <button className='mx-auto'><p>see more</p></button>
//           </div>
//           <div className='flex items-center gap-1'>
//             <button className='w-10 h-10 border-[1px] border-solid border-[#808080] rounded-full text-[#808080] '><FaAngleLeft /></button>
//             <button className='w-10 h-10 border-[1px] border-solid border-[#808080] rounded-full text-[#808080]'> <FaAngleRight /> </button>

//           </div>

//          </div>
//     </div>
//   )
// }

// export default CommonSlider
