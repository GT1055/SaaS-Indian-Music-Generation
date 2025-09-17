import StrokeImage from "./strokeImage";
import TeamMemberCard from "./teamMemberCard";

import Image1 from "../../assets/images/about/team1.png";
import Image2 from "../../assets/images/about/team2.png";
import Image3 from "../../assets/images/about/team3.png";
import Image4 from "../../assets/images/about/team6.png";
import Image5 from "../../assets/images/about/team5.png";

const Team = () => {
  return (
    <div className="my-10">
      <h4 className="uppercase">Team</h4>
      <div className="mt-6 flex items-center pl-8 gap-10 lg:justify-between justify-center pr-8 flex-wrap">
        <TeamMemberCard Image={Image1} name="Courtney" title="Founder" />
        <TeamMemberCard Image={Image2} name="Cierra" title="CTO" />
        <TeamMemberCard Image={Image3} name="Albert" title="Manager" />
        <TeamMemberCard Image={Image4} name="Alayna" title="Marketing" />
        <TeamMemberCard Image={Image5} name="Williamson" title="Developer" />
      </div>
      <div className="mt-4">
        <p className="leading-6">
          Our team is a blend of innovators, musicians, and AI specialists
          united by a passion for redefining music creation. Led by experts in
          artificial intelligence, sound engineering, and user experience
          design, we’re driven to make music accessible to everyone. With a
          shared vision of turning words into sound, our collective expertise
          ensures that [Your Website Name] stays at the forefront of technology,
          empowering users to compose music with just a few words, no matter
          their background or skill level. Together, we’re shaping the future of
          music creation.
        </p>
      </div>

      <StrokeImage />
    </div>
  );
};

export default Team;
