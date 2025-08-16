import React from "react";
import { FaHome, FaShoppingBag, FaBookOpen, FaUsers, FaClipboardList, FaBars, FaTimes } from "react-icons/fa";
 // Make sure to create this file

const Sidebar = ({ activePage, setActivePage, isOpen, setIsOpen }) => {
  const toggleSidebar = () => setIsOpen(!isOpen);

  const menuItems = [
    { name: "dashboard", icon: <FaHome />, label: "Dashboard" },
    { name: "products", icon: <FaShoppingBag />, label: "Products" },
    { name: "tutorials", icon: <FaBookOpen />, label: "Tutorials" },
    { name: "forum", icon: <FaUsers />, label: "Forum" },
    { name: "routine", icon: <FaClipboardList />, label: "Routine Tracker" },
  ];

  return (
    <>
      {/* Toggle Button */}
      <div className="sidebar-toggle" onClick={toggleSidebar}>
        {isOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
      </div>

      {/* Sidebar */}
      <div className={`sidebar ${isOpen ? "open" : "closed"}`}>
        <ul>
          {menuItems.map((item) => (
            <li
              key={item.name}
              className={activePage === item.name ? "active" : ""}
              onClick={() => setActivePage(item.name)}
            >
              {item.icon} <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Sidebar;
