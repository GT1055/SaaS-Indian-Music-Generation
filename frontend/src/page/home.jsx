/* eslint-disable no-unused-vars */
import React from "react";
import ShowCaseSlider from "../components/home/ShowCaseSlider";
import Categories from "../components/home/Categories";
import TrendingPlaylist from "../components/home/TrendingPlaylist";
import Banner from "../components/home/banner";
import TopCreators from "../components/home/TopCreators";

import CommonSlider from "../components/home/CommonSlider";
import cardImage from "../assets/images/home/cardImage.png";

const Home = () => {
  const apilogin =localStorage.getItem("islogin")
  console.log(apilogin)

  if (!apilogin || apilogin === "false") {
    localStorage.setItem("islogin", "false");
  }

  const images = [
    {
      id: 1,
      image: cardImage,
    },
    {
      id: 2,
      image: cardImage,
    },
    {
      id: 3,
      image: cardImage,
    },
    {
      id: 4,
      image: cardImage,
    },
    {
      id: 5,
      image: cardImage,
    },
    {
      id: 6,
      image: cardImage,
    },
    {
      id: 7,
      image: cardImage,
    },
  ];

  return (
    <div className="home-sec ">
      <Banner />
      <ShowCaseSlider />
      <CommonSlider title="AcidJazz" images={images} />
      <CommonSlider title="New" images={images} />
      <Categories />
      <CommonSlider title="Emotional" images={images} />
      <TrendingPlaylist />
      <CommonSlider title="HipHop" images={images} />
      <TopCreators />
      <CommonSlider title="Rock" images={images} />
    </div>
  );
};

export default Home;
