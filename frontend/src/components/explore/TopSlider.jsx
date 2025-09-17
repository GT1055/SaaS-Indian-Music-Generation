import { useState } from "react";
import Slider from "react-slick";

function SampleNextArrow(props) {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{ ...style, display: "block", background: "red" }}
      onClick={onClick}
    />
  );
}

function SamplePrevArrow(props) {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{ ...style, display: "block", background: "green" }}
      onClick={onClick}
    />
  );
}

function TopSlider() {
  const [currentTab, setCurrentTab] = useState("Funk");
  const toptabs = [
    {
      id: 1,
      title: "Rock",
    },
    {
      id: 2,
      title: "Pop music",
    },
    {
      id: 3,
      title: "Reggae",
    },
    {
      id: 4,
      title: "Funk",
    },
    {
      id: 5,
      title: "World music",
    },
    {
      id: 6,
      title: "Punk rock",
    },
    {
      id: 7,
      title: "Hard rock",
    },
  ];
  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 6,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,

    responsive: [
      {
        breakpoint: 650,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <div className="slider-container bg-white ">
      <Slider
        {...settings}
        className="items-center justify-center flex px-10 py-2"
      >
        {toptabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setCurrentTab(tab.title)}
            className={`btn-primary py-3 !shadow-none ${
              currentTab === tab.title ? "" : "!bg-white !text-[#808080]"
            }`}
          >
            {tab.title}
          </button>
        ))}
      </Slider>
    </div>
  );
}

export default TopSlider;
