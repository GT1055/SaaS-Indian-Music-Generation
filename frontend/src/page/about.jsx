import Button from "../components/shared/button";
import GifImage from "../assets/images/gifimage.gif";
import CardSlider from "../components/about/cardSlider";
import AboutUs from "../components/about/aboutUs";
import Team from "../components/about/team";
import Blog from "../components/about/blog";

const About = () => {
  return (
    <div>
      <div className="about p-2">
        {/* top section  */}
        <div className="flex flex-col items-center justify-center gap-8 mt-4">
          <h4 className="uppercase ">Make a song with TEXT-tUNE AI</h4>
          <Button text={"Make a song"} className={"btn-primary px-8 py-4"} />
          <div className="">
            <img src={GifImage} alt="" />
          </div>
        </div>
        {/* slider section  */}
        <CardSlider />
        {/* about us  */}
        <AboutUs />
        {/* team  */}
        <Team />
        {/* blog  */}
        <Blog />
      </div>
    </div>
  );
};

export default About;
