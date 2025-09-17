import Button from "../shared/button";
import { Modal } from "antd";
import { useState } from "react";

import UploadIcon from "../../assets/icons/upload.svg";

const UploadAudio = () => {
  const [audioModel, SetAudioModel] = useState(false);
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
      <Button
        onClick={showAudioModel}
        text={"Upload Audio"}
        className={"btn-secondary px-[20px] py-[10px] gap-2"}
        img={UploadIcon}
      />
      <Modal
        open={audioModel}
        onOk={handleOk}
        onCancel={handleCancel}
        centered
        className="upload-audio-model"
        width={400}
      >
        <div className="">
          <p className="small-title">Upload Audio</p>
          <div className="border-[1px] border-dashed border-[#808080] rounded-[25px] mt-10 h-[160px] flex flex-col items-center justify-center gap-10">
            <p className="small-title text-[16px]">Drag and drop here. or</p>
            <label htmlFor="file-upload">
              <input type="file" className="hidden" id="file-upload" />
              <Button
                text="Upload Audio"
                className={"btn-primary py-4 px-4"}
                onClick={() => document.getElementById("file-upload").click()}
              />
            </label>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default UploadAudio;
