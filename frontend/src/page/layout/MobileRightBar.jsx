import { useState } from "react";
import { MdLibraryMusic } from "react-icons/md";
import { Drawer } from "antd";
import RightBar from "./RightBar";

const MobileRightBar = () => {
  const [open, setOpen] = useState(false);

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  return (
    <>
      <button onClick={showDrawer} className="!shadow-none">
        <MdLibraryMusic />
      </button>
      <div className="">
        <Drawer
          placement="right"
          onClose={onClose}
          open={open}
          rootClassName="mobile-rightbar"
        >
          <div className=" ">
            <RightBar onClose={onClose} />
          </div>
        </Drawer>
      </div>
    </>
  );
};

export default MobileRightBar;
