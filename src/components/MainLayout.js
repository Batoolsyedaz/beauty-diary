import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Dashboard from "./Dashboard";

const MainLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // closed by default

  return (
    <div style={{ display: "flex" }}>
      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      {/* Main dashboard content */}
      <div
        className="main-content"
        style={{
          flexGrow: 1,
          transition: "margin-left 0.3s",
          marginLeft: isSidebarOpen ? "250px" : "0px", // shift content when sidebar opens
          padding: "20px",
        }}
      >
        <Dashboard />
      </div>
    </div>
  );
};

export default MainLayout;
