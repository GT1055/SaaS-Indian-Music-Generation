import { useState } from "react";
import ListCard from "./ListCard";

const SongList = () => {
  const [isPlay, setIsPlay] = useState(null);
  return (
    <div className=" flex-1 ">
      <div className="flex flex-col gap-2">
        <ListCard
          publicbtn="true"
          listId="2"
          isPlay={isPlay}
          setIsPlay={setIsPlay}
        />
        <ListCard
          publicbtn="true"
          listId="1"
          isPlay={isPlay}
          setIsPlay={setIsPlay}
        />
        <ListCard
          publicbtn="true"
          listId="3"
          isPlay={isPlay}
          setIsPlay={setIsPlay}
        />
        <ListCard
          publicbtn="true"
          listId="4"
          isPlay={isPlay}
          setIsPlay={setIsPlay}
        />
        <ListCard
          publicbtn="true"
          listId="5"
          isPlay={isPlay}
          setIsPlay={setIsPlay}
        />
      </div>
    </div>
  );
};

export default SongList;
