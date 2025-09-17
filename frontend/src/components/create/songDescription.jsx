import Button from "../shared/button";
import MusicIcon from "../../assets/icons/musicicon.svg";
import LanguageIcon from "../../assets/icons/language.svg";

import { Modal } from "antd";
import { useState } from "react";
import SelectLanguage from "./selectLanguage";
import UploadAudio from "./uploadAudio";
import CopyText from "./CopyText";
const SongDescription = () => {
  const [languageModel, SetLanguageModel] = useState(false);

  const handleOk = () => {
    SetLanguageModel(false);
  };
  const handleCancel = () => {
    SetLanguageModel(false);
  };
  const showLanguageModel = () => {
    SetLanguageModel(true);
  };
  return (
    <>
      <div className="bg-[#FFF] rounded-[15px] w-full lg:max-w-[450px] py-2 px-2">
        <div className=" scroll-bar-custom  w-full h-[100vh]  p-3 overflow-y-scroll">
          <p className="text-[#210B32] text-[24px] ">Song Description</p>
          {/* toggle buttons  */}
          <div className="flex sm:items-center sm:justify-between mt-4 sm:flex-row flex-col gap-4 ">
            <div className="flex items-center gap-2">
              <label className="switch">
                <input type="checkbox" />

                <div className="slider"></div>
                <div className="slider-card">
                  <div className="slider-card-face slider-card-front"></div>
                  <div className="slider-card-face slider-card-back"></div>
                </div>
              </label>
              <p className="medium text-[#210B32]">Custom</p>
            </div>
            <div className="flex items-center gap-2">
              <label className="switch">
                <input type="checkbox" />

                <div className="slider"></div>
                <div className="slider-card">
                  <div className="slider-card-face slider-card-front"></div>
                  <div className="slider-card-face slider-card-back"></div>
                </div>
              </label>
              <p className="medium text-[#210B32]">Instrumental</p>
            </div>
          </div>

          {/* textarea and create button  */}
          <div className="mt-3 bg-[#F4F4F4] rounded-[15px] p-2">
            <textarea
              placeholder="Describe the music that you want"
              className="p-3 bg-[#FFF] border-[1.5px] border-solid border-[#E7E7E7] rounded-[12px] h-[150px] sm:h-[105px] w-full"
            ></textarea>
            <div className="flex items-center justify-between mt-2 mb-2">
              <p className="medium">0/200 Words</p>
              <Button
                text="Create"
                className={"btn-primary px-[20px] py-[10px]  gap-2 "}
                img={MusicIcon}
              />
            </div>
          </div>
          {/* selct language and uplaod audio  */}
          <div className="mt-4 flex sm:items-center justify-between sm:flex-row flex-col gap-4">
            <Button
              onClick={showLanguageModel}
              text={"Select Language"}
              className={"btn-secondary px-[20px] py-[10px] gap-2"}
              img={LanguageIcon}
            />
            <UploadAudio />
          </div>
          {/* prompt examples  */}

          <div className="mt-10">
            <p className="text-[#210B32] text-[24px] mb-4">Prompt Examples</p>
            <CopyText
              text={
                " Make a song to celebrate a birthday holiday, or other special life events"
              }
            />
            <CopyText
              text={
                " Make a song to celebrate a birthday holiday, or other special life events"
              }
            />
            <CopyText
              text={
                " Make a song to celebrate a birthday holiday, or other special life events"
              }
            />
            <CopyText
              text={
                " Make a song to celebrate a birthday holiday, or other special life events"
              }
            />
            <CopyText
              text={
                " Make a song to celebrate a birthday holiday, or other special life events"
              }
            />
            <CopyText
              text={
                " Make a song to celebrate a birthday holiday, or other special life events"
              }
            />
          </div>
        </div>
      </div>

      <Modal
        open={languageModel}
        onOk={handleOk}
        onCancel={handleCancel}
        centered
        className="upload-audio-model"
        width={400}
      >
        <SelectLanguage />
      </Modal>
    </>
  );
};

export default SongDescription;
