import Button from "../shared/button";
import { Modal } from "antd";
import { useState } from "react";

import Delete from "../../assets/icons/delet.svg";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const DeleteItem = () => {
  const [audioModel, SetAudioModel] = useState(false);
  const showAudioModel = () => {
    SetAudioModel(true);
  };
  const handleOk = () => {
    SetAudioModel(false);
    toast("Song Deleted Successfully");
  };
  const handleCancel = () => {
    SetAudioModel(false);
  };

  return (
    <>
      <button onClick={showAudioModel}>
        <img src={Delete} alt="" />
      </button>
      <Modal
        open={audioModel}
        onOk={handleOk}
        onCancel={handleCancel}
        centered
        className="upload-audio-model"
        width={400}
      >
        <div className="flex items-center flex-col gap-4">
          <div className="bg-red-100 rounded-full p-4 mt-8">
            <img src={Delete} alt="" className="w-12" />
          </div>
          <p className="mt-4 small-title">Are you sure?</p>
          <p className="medium">You will not able to recover this file!</p>
          <div className="mt-4 flex items-center gap-4 w-full">
            <Button
              onClick={handleCancel}
              className={"btn-secondary flex-1 py-4"}
              text="Cancel"
            />
            <Button
              onClick={handleOk}
              className={"btn-primary flex-1 py-4"}
              text={"Delete"}
            />
          </div>
        </div>
      </Modal>
    </>
  );
};

export default DeleteItem;
