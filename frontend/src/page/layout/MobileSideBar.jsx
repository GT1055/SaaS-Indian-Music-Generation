import { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { ImCross } from "react-icons/im";
import { Drawer } from "antd";
import { RxCross2 } from "react-icons/rx";
import Sidebar from "./Sidebar";
import { useLocation } from "react-router-dom";
const MobileSideBar = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const isAdmin = location.pathname.includes("admin");
  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  return (
    <>
      <button onClick={showDrawer} className="!shadow-none">
        {open ? (
          <RxCross2 className="font-extrabold text-xl  " />
        ) : (
          <GiHamburgerMenu />
        )}
      </button>
      <div className="mobile-sidebar">
        <Drawer placement="left" onClose={onClose} open={open}>
          <div className=" ">
            {isAdmin ? (
              <Sidebar IsAdmin={true} setOpen={setOpen} />
            ) : (
              <Sidebar setOpen={setOpen} />
            )}
          </div>
        </Drawer>
      </div>
    </>
  );
};

export default MobileSideBar;
