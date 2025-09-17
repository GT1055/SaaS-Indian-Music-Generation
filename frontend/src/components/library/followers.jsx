import FollowerCard from "./followerCard";
import Image from "../../assets/images/library/followercard2.png";

const Followers = () => {
  return (
    <div>
      <div className="mt-4 px-4 h-[60vh] overflow-y-scroll scroll-box  scroll-bar-custom">
        <div className="flex flex-wrap items-center gap-4 justify-center">
          <FollowerCard image={Image} />
          <FollowerCard image={Image} />
          <FollowerCard image={Image} />
          <FollowerCard image={Image} />
          <FollowerCard image={Image} />
          <FollowerCard image={Image} />
          <FollowerCard image={Image} />
          <FollowerCard image={Image} />
          <FollowerCard image={Image} />
          <FollowerCard image={Image} />
          <FollowerCard image={Image} />
          <FollowerCard image={Image} />
          <FollowerCard image={Image} />
          <FollowerCard image={Image} />
          <FollowerCard image={Image} />
        </div>
      </div>
    </div>
  );
};

export default Followers;
