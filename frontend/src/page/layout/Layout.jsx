/* eslint-disable no-unused-vars */
import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
// import Footer from "./Footer";
import Sidebar from "./Sidebar";
import RightBar from "./RightBar";

const Layout = () => {
  return (
    <>
      {/* Navbar  */}

      <Navbar />
      <main>
        {/* outlet  */}
       
        <div className="left-sidebar">
          <Sidebar />
        </div>
        <div className="main-section">
          <Outlet />
        </div>
        <div className="right-sidebar">
          <RightBar />
        </div>
      </main>
    </>
  );
};

export default Layout;
