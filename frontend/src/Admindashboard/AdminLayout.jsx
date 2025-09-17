/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../page/layout/Navbar";
import Sidebar from "../page/layout/Sidebar";
// import Footer from "./Footer";

const AdminLayout = () => {
  const [admin, setAdmin] = useState(true);
  useEffect(() => {
    setAdmin(true);
  }, []);
  return (
    <>
      {/* Navbar  */}

      <Navbar />
      <main className="admin-dashboard">
        {/* outlet  */}

        <div className="left-sidebar">
          <Sidebar IsAdmin={admin} />
        </div>
        <div className="main-section">
          <Outlet />
        </div>
      </main>
    </>
  );
};

export default AdminLayout;
