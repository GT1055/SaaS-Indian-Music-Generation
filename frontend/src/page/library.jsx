/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import Songs from "../components/library/songs";
import Playlist from "../components/library/playlist";
import Following from "../components/library/following";
import Followers from "../components/library/followers";
import UploadAudio from "../components/create/uploadAudio";

const Library = () => {
  const [currenttab, setCurrenTab] = useState("Songs");
  const tabs = [
    {
      id: 1,
      title: "Songs",
    },
    {
      id: 2,
      title: "Playlist",
    },
    {
      id: 3,
      title: "Following",
    },
    {
      id: 4,
      title: "Followers",
    },
    {
      id: 5,
      title: "Likes",
    },
  ];
  return (
    <div>
      <div className="library-sec ">
        <div className="flex sm:items-center justify-between p-4 sm:flex-row flex-col gap-4">
          <h3 className="small-title font-bold text-[32px]">LIBRARY</h3>
          {currenttab === "Songs" && <UploadAudio />}
        </div>
        {/* tabs  */}
        <div className="mt-0 sm:mt-10 flex sm:items-center justify-start sm:justify-start gap-4 sm:gap-4 p-4 flex-wrap ">
          {tabs.map((tab) => (
            <div
              onClick={() => setCurrenTab(tab.title)}
              key={tab.id}
              className={` border-b-2 border-solid  ${
                currenttab === tab.title
                  ? "text-[#2B2B2] border-[#C1018C] "
                  : "text-[#808080] border-transparent"
              }`}
            >
              <button
                className={`font-Metropolis text-[16px] font-semibold shadow-none sm:px-6 py-2 px-4  rounded-none    ${
                  currenttab === tab.title
                    ? "text-[#2B2B2]  "
                    : "text-[#808080] "
                }`}
              >
                {tab.title}
              </button>
            </div>
          ))}
        </div>
        {/* main content  */}
        <div className="mt-4">
          {currenttab === "Songs" && (
            <>
              <Songs />
            </>
          )}
          {currenttab === "Playlist" && (
            <>
              <Playlist />
            </>
          )}
          {currenttab === "Following" && (
            <>
              <Following />
            </>
          )}
          {currenttab === "Followers" && (
            <>
              <Followers />
            </>
          )}
          {currenttab === "Likes" && (
            <>
              <div className="px-4">
                <p className="text-center mt-10">No Likes</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Library;
