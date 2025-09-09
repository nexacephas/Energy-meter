import React, { useState, useEffect } from "react";
import Dashboard from "./components/Dashboard/Dashboard";
import History from "./components/History/History";
import Sidebar from "./components/Sidebar/Sidebar";
import Navbar from "./components/Navbar/Navbar";
import "./index.css";

function App() {
  const [theme, setTheme] = useState("light");
  const [activePage, setActivePage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 1024);

  // Update theme attribute
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Handle window resize to auto-show sidebar on desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setSidebarOpen(true);
      else setSidebarOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const closeSidebar = () => {
    if (window.innerWidth < 1024) setSidebarOpen(false);
  };

  return (
    <div className="app-container">
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        toggleSidebar={toggleSidebar}
      />

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        isOpen={sidebarOpen}
        closeSidebar={closeSidebar}
      />

      {/* Overlay for mobile */}
      {sidebarOpen && window.innerWidth < 1024 && (
        <div className="overlay" onClick={closeSidebar}></div>
      )}

      <div
        className="main-content"
        style={{
          marginLeft: window.innerWidth >= 1024 ? "220px" : "0px",
          marginTop: "60px",
          transition: "margin-left 0.3s",
        }}
      >
        {activePage === "Dashboard" && <Dashboard />}
        {activePage === "History" && <History />}
      </div>
    </div>
  );
}

export default App;
