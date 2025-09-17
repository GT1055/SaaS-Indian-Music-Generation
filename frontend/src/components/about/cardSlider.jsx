import MySwiper from "./slider/MySwiper";
import StrokeImage from "./strokeImage";

const CardSlider = () => {
  return (
    <div className="my-10 about">
      <div className="about-slider">
        <MySwiper />
      </div>
      <StrokeImage />
    </div>
  );
};

export default CardSlider;
