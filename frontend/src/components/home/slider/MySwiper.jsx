import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Navigation, Pagination } from "swiper/modules";
import EffectCarousel from "./effect-carousel.esm.js";
import Image from "../../../assets/images/home/homeslider.png";
import Image2 from "../../../assets/images/home/homeslide2.png";
import Image3 from "../../../assets/images/home/homeslide3.png";
import Image4 from "../../../assets/images/home/homeslide4.png";
import Image5 from "../../../assets/images/home/homseslide5.png";

import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";

import "swiper/css";
import "swiper/css/a11y";
import "./effect-carousel.css";
import "./MySwiper.css";
import SlideCardContent from "./slideCardContent.jsx";

export default function MySwiper() {
  const swiperParameters = {
    loop: true,
    breakpoints: {
      300: {
        slidesPerView: 1, // Show only 1 slide below 650px
        centeredSlides: false, // Adjust centering if needed
      },
      650: {
        initialSlide: 1,
        slidesPerView: 2.6, // Your current setting for larger screens
        centeredSlides: true,
      },
      // You can add more breakpoints for larger screens if needed
    },
    effect: "carousel",
    centeredSlides: true,
    modules: [A11y, Navigation, Pagination, EffectCarousel],
    // slidesPerView: 2.6,
    navigation: { enabled: true },
    pagination: { clickable: true, enabled: true },
  };

  // const swiperParameters = {
  //   // modules: [A11y, EffectCarousel],
  //   // slidesPerView: "auto",
  //   loop: true,
  //   breakpoints: {
  //     768: { initialSlide: 1 },
  //   },

  //   effect: "carousel",
  //   centeredSlides: true,
  //   modules: [A11y, Navigation, Pagination, EffectCarousel],
  //   slidesPerView: 2.6,
  //   navigation: { enabled: true },
  //   pagination: { clickable: true, enabled: true },
  // };
  return (
    <div className="relative ">
      <Swiper {...swiperParameters}>
        <SwiperSlide className="swiper-slide-cf25">
          <div className="swiper-slide-bg-image swiper-slide-bg-image-c61b swiper-carousel-animate-opacity">
            <img src={Image2} className="w-full h-full" />
            <SlideCardContent />
          </div>
        </SwiperSlide>

        <SwiperSlide className="swiper-slide-cf25">
          <div className="swiper-slide-bg-image swiper-slide-bg-image-c61b swiper-carousel-animate-opacity">
            <img src={Image} className="w-full h-full" />
            <SlideCardContent />
          </div>
        </SwiperSlide>

        <SwiperSlide className="swiper-slide-cf25">
          <div className="swiper-slide-bg-image swiper-slide-bg-image-c61b swiper-carousel-animate-opacity">
            <img src={Image3} className="w-full h-full" />
            <SlideCardContent />
          </div>
        </SwiperSlide>

        <SwiperSlide className="swiper-slide-cf25">
          <div className="swiper-slide-bg-image swiper-slide-bg-image-c61b swiper-carousel-animate-opacity">
            <img src={Image4} className="w-full h-full" />
            <SlideCardContent />
          </div>
        </SwiperSlide>

        <SwiperSlide className="swiper-slide-cf25">
          <div className="swiper-slide-bg-image swiper-slide-bg-image-c61b swiper-carousel-animate-opacity">
            <img src={Image5} className="w-full h-full" />
            <SlideCardContent />
          </div>
        </SwiperSlide>
        <SwiperSlide className="swiper-slide-cf25">
          <div className="swiper-slide-bg-image swiper-slide-bg-image-c61b swiper-carousel-animate-opacity">
            <img src={Image5} className="w-full h-full" />
            <SlideCardContent />
          </div>
        </SwiperSlide>
        <SwiperSlide className="swiper-slide-cf25">
          <div className="swiper-slide-bg-image swiper-slide-bg-image-c61b swiper-carousel-animate-opacity">
            <img src={Image5} className="w-full h-full" />
            <SlideCardContent />
          </div>
        </SwiperSlide>
      </Swiper>
      <div
        className="swiper-button-next"
        role="button"
        aria-label="Next slide"
        aria-controls="swiper-wrapper-94b42333179fb947"
      >
        <FaAngleLeft />
      </div>
      <div
        className="swiper-button-prev"
        role="button"
        aria-label="Previos slide"
        aria-controls="swiper-wrapper-94b42333179fb947"
      >
        <FaAngleRight />
      </div>
    </div>
  );
}
