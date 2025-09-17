import ShadeMusicCard from "../home/ShadeMusicCard";
import Plus from "../../assets/icons/plus.svg";
import { Modal } from "antd";
import { useState } from "react";
import Button from "../shared/button";
import { useNavigate } from "react-router-dom";

const Playlist = () => {
  const [audioModel, SetAudioModel] = useState(false);
  const navigate = useNavigate();
  const showAudioModel = () => {
    SetAudioModel(true);
  };
  const handleOk = () => {
    SetAudioModel(false);
  };
  const handleCancel = () => {
    SetAudioModel(false);
  };
  return (
    <>
      <div>
        <div className="mt-4 flex  flex-wrap items-start gap-4 px-4 h-[80vh] overflow-y-scroll scroll-box  scroll-bar-custom justify-center">
          <div
            onClick={showAudioModel}
            className="bg-[#FFF] rounded-[15px] h-[285px] w-[177px] p-[15px] cursor-pointer"
          >
            <div className="w-full h-full rounded-[15px] border-[1px] border-dashed border-[#808080] flex items-center justify-center gap-4 flex-col">
              <img src={Plus} alt="" />
              <p className="small-title text-[14px]">Create Playlist </p>
            </div>
          </div>
          <ShadeMusicCard />
          <ShadeMusicCard />
          <ShadeMusicCard />
          <ShadeMusicCard />
          <ShadeMusicCard />
          <ShadeMusicCard />
          <ShadeMusicCard />
        </div>
      </div>
      <Modal
        open={audioModel}
        onOk={handleOk}
        onCancel={handleCancel}
        centered
        className="upload-audio-model"
        width={500}
      >
        <div className="">
          <p className="small-title">Update Playlist Details</p>
          <div className="mt-6 bg-[#FFF] rounded-[8px] border-[1px] border-solid border-[#E7E7E7] p-4">
            <input
              type="text"
              placeholder="Playlist Name"
              className="bg-transparent text-[#808080] placeholder:text-[#808080] font-Metropolis"
            />
          </div>
          <div className="mt-4 bg-[#FFF] rounded-[8px] border-[1px] border-solid border-[#E7E7E7] ">
            <textarea
              placeholder="Playlist description"
              className="bg-transparent text-[#808080] placeholder:text-[#808080] font-Metropolis p-4 w-full min-h-24"
            ></textarea>
          </div>
          <div className="flex items-end justify-end mt-6">
            <Button
              className={"btn-primary px-12 py-4"}
              text="Save"
              onClick={() => navigate("/library/create-playlist")}
            />
          </div>
        </div>
      </Modal>
    </>
  );
};

export default Playlist;
