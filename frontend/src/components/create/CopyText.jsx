/* eslint-disable react/prop-types */

import CopyIcon from "../../assets/icons/copyicon.svg";
import Button from "../shared/button";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const CopyText = ({ text }) => {
  const copyText = text;

  const handleCopy = () => {
    navigator.clipboard
      .writeText(copyText)
      .then(() => {
        toast("Text Copied");
      })
      .catch((err) => {
        toast(err);
      });
  };
  return (
    <div className="mt-2 p-5 bg-[#F4F4F4] rounded-[8px] flex items-center justify-between gap-[10px]">
      <p className="medium text-center">{copyText}</p>
      <Button img={CopyIcon} onClick={handleCopy} />
      <ToastContainer />
    </div>
  );
};

export default CopyText;
