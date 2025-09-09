import React from "react";
import { FaTachometerAlt, FaHistory, FaTimes } from "react-icons/fa";
import "./Sidebar.css";

const Sidebar = ({ activePage, setActivePage, isOpen, toggleSidebar }) => {
  const menuItems = [
    { name: "Dashboard", icon: <FaTachometerAlt /> },
    { name: "History", icon: <FaHistory /> },
  ];

  return (
    <div className={`sidebar ${isOpen ? "open" : "closed"}`}>
      <div className="sidebar-header">
        <h2>Energy Dashboard</h2>
        <button className="close-btn" onClick={toggleSidebar}>
          <FaTimes />
        </button>
      </div>

      <ul className="menu">
        {menuItems.map((item, i) => (
          <li
            key={i}
            className={activePage === item.name ? "active" : ""}
            onClick={() => {
              setActivePage(item.name);
              if (window.innerWidth < 768) toggleSidebar(); // auto close on mobile
            }}
          >
            <span className="icon">{item.icon}</span>
            <span className="label">{item.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
