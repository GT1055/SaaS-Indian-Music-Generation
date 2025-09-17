import CardImage from "../../assets/images/girl1.png";
import Cross from "../../assets/icons/crossicon.svg";
import kakerImage from "../../assets/images/kakerimage.png";
import LikeIcon from "../../assets/icons/like-icon.png";
import DisLikeIcon from "../../assets/icons/dislike-icon.png";
import LinkIcon from "../../assets/icons/link-icon.svg";
const RightBar = ({ onClose }) => {
  return (
    <div className="scroll-bar-custom rightbar-scroll w-full h-full  p-[5px]">
      <div className="">
        <div className="relative">
          <img src={CardImage} alt="" className="w-full" />
          <button
            onClick={onClose}
            className="absolute top-2 right-2 bg-[#F4F4F4] bg-opacity-90"
          >
            <img src={Cross} alt="" />
          </button>
          <div className="absolute bottom-2 left-2 bg-[#F4F4F4] text-[16px] p-2 rounded-[8px] font-Metropolis font-semibold bg-opacity-90">
            Fairy Tale
          </div>
        </div>
        <div className="mt-[10px] p-2 rounded-[8px] bg-white bg-opacity-90 flex items-center gap-2 w-fit">
          <img src={kakerImage} alt="" />
          <span>kaker Mix</span>
        </div>
        {/* icons  */}
        <div className="mt-[10px] flex items-center gap-[10px]">
          <img src={LikeIcon} alt="" />
          <img src={DisLikeIcon} alt="" />
          <img src={LinkIcon} alt="" />
        </div>
        <div className="mt-[10px]">
          <p className="small text-right text-[#2B2B2B]">
            2 September 2024 at 15:06
          </p>
        </div>
        <div className="mt-5">
          <p className="text-[#2B2B2B] font-bold">Fairy Tale</p>
          <p className="mt-2 medium">[Verse]</p>
          <p className="medium">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam blandit
            posuere tristique. Vestibulum urna nulla, posuere ac efficitur
            interdum, viverra viverra purus. Duis ut turpis elit. Fusce elit
            sem, blandit vitae accumsan vitae, consectetur a tortor.
          </p>
          <p className="mt-4 medium">[Verse]</p>
          <p className="medium">
            Nullam malesuada lorem ut justo interdum, ut fermentum mi eleifend.
            Vestibulum molestie egestas ullamcorper. Sed tellus urna, venenatis
            faucibus dolor eu, sagittis malesuada nisi. In hac habitasse platea
            dictumst.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RightBar;
