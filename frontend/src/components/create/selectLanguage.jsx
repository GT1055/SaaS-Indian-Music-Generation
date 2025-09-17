/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import Search from "../../assets/icons/search.svg";

const SelectLanguage = () => {
  const [currentLanguage, setCurrentLanguage] = useState("English");
  const [search, setSearch] = useState("");
  const languages = [
    {
      id: 1,
      title: "English",
    },
    {
      id: 2,
      title: "Hindi",
    },
    {
      id: 3,
      title: "Tamil",
    },
    {
      id: 4,
      title: "Telugu",
    },
    {
      id: 5,
      title: "Malayalam",
    },
    {
      id: 6,
      title: "kannada",
    },
    {
      id: 7,
      title: "Punjabi",
    },
    {
      id: 8,
      title: "Bengali",
    },
    {
      id: 9,
      title: "Marathi",
    },
    {
      id: 10,
      title: "Arabic",
    },
  ];
  const buttonlist = languages.filter((language) =>
    language.title.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div>
      <p className="small-title">Select Language </p>
      <div className="w-full mt-6 h-[40px] flex items-center border-[2px] border-solid border-[#C1018C] rounded-[12px] px-[10px] gap-2">
        <img src={Search} alt="" />
        <div className="w-full">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            className="text-[14px] text-[#C1018C] w-full placeholder:text-[#C1018C] font-Metropolis font-semibold bg-transparent"
            placeholder="Search "
          />
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 ">
        {buttonlist.map((data) => (
          <button
            onClick={() => setCurrentLanguage(data.title)}
            key={data.id}
            className={`p-[10px] w-[46%] font-Metropolis text-[14px] ${
              currentLanguage === data.title
                ? "bg-[#C1018C] text-[#FFF] "
                : "bg-[#FFF] border-[1px] border-solid border-[#E7E7E7] text-[2B2B2B]"
            }`}
          >
            {data.title}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SelectLanguage;
