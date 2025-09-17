import MySwiper from "./slider/MySwiper";

const CardsSlider = () => {
  return (
    <div className=" sm:h-[533px] sm:pt-[120px] rounded-[10px] bg-[#FFF]  bg-opacity-60 relative">
      <div className="explore-card-slider mt-auto h-[300px] sm:h-auto">
        <MySwiper />
      </div>
    </div>
  );
};

export default CardsSlider;
