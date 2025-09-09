import React from "react";
import { FaSun, FaMoon, FaBars } from "react-icons/fa";
import "./Navbar.css";

const Navbar = ({ theme, toggleTheme, toggleSidebar }) => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        {/* Hamburger for mobile */}
        <div
          className="hamburger"
          onClick={toggleSidebar}
          style={{ color: theme === "light" ? "#000" : "#fff" }}
        >
          <FaBars />
        </div>
        <h1 className="navbar-title">Energy Dashboard</h1>
      </div>

      <div className="navbar-right">
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          style={{
            color: theme === "light" ? "#000" : "#fff",
            borderColor: theme === "light" ? "#000" : "#fff",
          }}
        >
          {theme === "light" ? <FaMoon /> : <FaSun />}
        </button>
        <div
          className="user-avatar"
          style={{ backgroundColor: theme === "light" ? "#000" : "#fff", color: theme === "light" ? "#fff" : "#000" }}
        >
          JD
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
