import Button from "../shared/button";
import { Modal } from "antd";
import { useState } from "react";
import pic from "../../assets/images/library/songpic1.png";

const EditDetails = () => {
  const [model, SetModel] = useState(false);
  const showModel = () => {
    SetModel(true);
  };
  const handleOk = () => {
    SetModel(false);
  };
  const handleCancel = () => {
    SetModel(false);
  };

  return (
    <>
      <div
        onClick={showModel}
        className="bg-[#FFF]  border-[1.5px] border-solid border-[#E7E7E7] p-[10px] rounded-[8px] w-[173px] small-title medium"
      >
        Reuse prompt
      </div>
      <Modal
        open={model}
        onOk={handleOk}
        onCancel={handleCancel}
        centered
        className="upload-audio-model"
        width={400}
      >
        <div className="">
          <p className="small-title">Edit Song Details</p>
          <p className="mt-6 small-title medium">Title</p>
          <div className="bg-[#FFF] mt-4  border-[1.5px] border-solid border-[#E7E7E7] p-[10px] rounded-[8px] small-title medium">
            Reuse prompt
          </div>

          <div className="p-4 bg-[#FFF] rounded-[20px] mt-4">
            <div className="border-[1px] border-dashed border-[#808080] rounded-[25px]   flex flex-col items-center justify-center gap-3 p-2">
              <img src={pic} alt="" className="w-full h-[160px]" />
              <label htmlFor="file-upload">
                <input type="file" className="hidden" id="file-upload" />
                <Button
                  text="Add New  Image"
                  className={"btn-primary py-4 px-8 !shadow-none"}
                  onClick={() => document.getElementById("file-upload").click()}
                />
              </label>
            </div>
          </div>
          <div className="mt-2 p-2 border-t-[1px] border-solid border-[#C1018C] flex gap-2 justify-between">
            <Button
              onClick={handleCancel}
              text={"Cancel"}
              className={"flex-1 btn-secondary py-3"}
            />
            <Button
              onClick={handleOk}
              text={"Submit"}
              className={"flex-1 btn-primary py-3"}
            />
          </div>
        </div>
      </Modal>
    </>
  );
};

export default EditDetails;
