import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Products from "./components/Products";
import Tutorials from "./components/Tutorials";
import Forum from "./components/Forum";
import RoutineTracker from "./components/RoutineTracker";
import "./App.css"; // Optional global styles

function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // closed by default

  const renderContent = () => {
  switch (activePage) {
    case "dashboard": return <Dashboard setActivePage={setActivePage} />;
    case "products": return <Products />;
    case "tutorials": return <Tutorials />;
    case "forum": return <Forum />;
    case "routine": return <RoutineTracker />;
    default: return <Dashboard setActivePage={setActivePage} />;
  }
};

  return (
    <div className="app-container" style={{ display: "flex" }}>
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      <div
        className="content"
        style={{
          flexGrow: 1,
          transition: "margin-left 0.3s ease",
          marginLeft: isSidebarOpen ? "250px" : "0px",
          padding: "20px",
        }}
      >
        {renderContent()}
      </div>
    </div>
  );
}

export default App;
