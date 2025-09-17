import { useState } from "react";
import notification from "../../assets/icons/notification1.svg";
import Button from "../../components/shared/button";
import SingleMessage from "./singleMessage";
import { Drawer } from "antd";

const Notification = () => {
  const [open, setOpen] = useState(false);

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  return (
    <>
      <Button
        onClick={showDrawer}
        img={notification}
        className={"shadow-none w-[36px] md:w-10 lg:w-auto"}
      />
      <div className="notification-panel">
        <Drawer className="  " onClose={onClose} open={open}>
          <div className="">
            <div className="">
              <h4 className="small-title text-[18px]  mb-6">Notifications</h4>
              {/* we set our scroll-y option here */}
              <div className=" ">
                {/* our content  */}
                <div className="">
                  <SingleMessage />
                  <SingleMessage />
                  <SingleMessage />
                  <SingleMessage />
                  <SingleMessage />
                  <SingleMessage />
                  <SingleMessage />
                  <SingleMessage />
                  <SingleMessage />
                  <SingleMessage />
                  <SingleMessage />
                  <SingleMessage />
                </div>
              </div>
            </div>
          </div>
        </Drawer>
      </div>
    </>
  );
};

export default Notification;
