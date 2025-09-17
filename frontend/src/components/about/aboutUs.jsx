import Starimage from "../../assets/images/about/star1.png";
import StrokeImage from "./strokeImage";

const AboutUs = () => {
  return (
    <div className="my-10">
      <h4 className="uppercase">About Us</h4>
      <div className="mt-6 flex flex-col  gap-4 lg:flex-row items-center lg:items-start">
        <div className=" ">
          <img src={Starimage} alt="" className="w-[290px]" />
        </div>
        <div className=" flex-1 ">
          <p className="leading-6">
            At Text-Tune AI, we believe that creativity has no boundaries. Our
            mission is to empower anyone, anywhere, to turn their ideas into
            music. Using cutting-edge AI technology, we transform text
            descriptions into unique, original soundtracks, making music
            creation as easy as typing out your thoughts.
          </p>
          <p className="mt-4 leading-6">
            Whether you're a musician seeking inspiration, a content creator
            looking for custom sound, or someone who just loves to experiment
            with soundscapes, our platform is designed to fuel your imagination.
            With support for multiple languages, we enable users from across the
            globe to express their musical vision, no matter the language or
            style.
          </p>
          <p className="mt-4 leading-6">
            At the heart of our platform is the belief that music is for
            everyone—and now, anyone can create it. Discover the future of music
            generation with just a few words, and let your ideas come to life in
            sound.
          </p>
        </div>
      </div>
      <StrokeImage />
    </div>
  );
};

export default AboutUs;
