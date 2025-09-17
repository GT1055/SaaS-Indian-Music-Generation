/* eslint-disable react/prop-types */
import ListCard from "../create/ListCard";
// import Like from "../../assets/icons/likeicon2.svg";
import Language from "../../assets/icons/language2.svg";
import box from "../../assets/icons/box.svg";
import tile from "../../assets/icons/tiles2.svg";
import Button from "../shared/button";
import { useState } from "react";
import cardImage from "../../assets/images/home/cardImage.png";
import MusicCard from "../home/MusicCard";

const PlayListSection = ({ likebtn }) => {
  const [view, setView] = useState("tiles");
  const [isPlay, setIsPlay] = useState(null);

  return (
    <div>
      <div
        className={`flex items-center ${
          likebtn ? "justify-between" : "justify-end"
        } mt-8 px-4`}
      >
        {likebtn && (
          <div className="items-center flex justify-center gap-2">
            {/* <Button
              text={"Liked"}
              img={Like}
              className={"text-[16px] bg-[#FFF] flex items-center gap-2 px-4 "}
            /> */}
            <Button
              text={"Public"}
              img={Language}
              className={"text-[16px] bg-[#FFF] flex items-center gap-2 px-4 "}
            />
          </div>
        )}
        <div className="bg-[#E7E7E7] rounded-[12px] p-[5px] flex items-center gap-2 bg justify-center ">
          <Button
            onClick={() => {
              setView("tiles");
            }}
            img={tile}
            className={`  px-4 ${view === "tiles" ? "bg-[#FFF]" : ""}`}
          />
          <Button
            onClick={() => {
              setView("box");
            }}
            img={box}
            className={`  px-4 ${view === "box" ? "bg-[#FFF]" : ""}`}
          />
        </div>
      </div>

      <div className="h-[80vh] overflow-y-scroll  scroll-bar-custom   mt-10 scroll-box px-4 ">
        {view === "tiles" ? (
          <div className=" flex flex-col w-full gap-4">
            <ListCard isPlay={isPlay} setIsPlay={setIsPlay} listId="1" />
            <ListCard isPlay={isPlay} setIsPlay={setIsPlay} listId="2" />
            <ListCard isPlay={isPlay} setIsPlay={setIsPlay} listId="3" />
            <ListCard isPlay={isPlay} setIsPlay={setIsPlay} listId="4" />
            <ListCard isPlay={isPlay} setIsPlay={setIsPlay} listId="5" />
            <ListCard isPlay={isPlay} setIsPlay={setIsPlay} listId="6" />
            <ListCard isPlay={isPlay} setIsPlay={setIsPlay} listId="7" />
            <ListCard isPlay={isPlay} setIsPlay={setIsPlay} listId="8" />
            <ListCard isPlay={isPlay} setIsPlay={setIsPlay} listId="9" />
            <ListCard isPlay={isPlay} setIsPlay={setIsPlay} listId="10" />
          </div>
        ) : (
          <div className="mt-4 flex w-full flex-wrap gap-4 justify-center">
            <MusicCard image={cardImage} />
            <MusicCard image={cardImage} />
            <MusicCard image={cardImage} />
            <MusicCard image={cardImage} />
            <MusicCard image={cardImage} />
            <MusicCard image={cardImage} />
            <MusicCard image={cardImage} />
          </div>
        )}
      </div>
    </div>
  );
};

export default PlayListSection;
