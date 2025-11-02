// Sidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import { Home, Activity, Brain, Package, Users, Server } from "lucide-react";

const Sidebar = ({ isDark }) => {
  const navItems = [
    { name: "Home", path: "/", icon: <Home size={40} /> },
    { name: "Usage Analytics", path: "/usage", icon: <Activity size={40} /> },
    { name: "AI Insights", path: "/ai-insights", icon: <Brain size={40} /> },
    { name: "Inventory Plans", path: "/inventory", icon: <Package size={40} /> },
    { name: "Customer Intelligence", path: "/customers", icon: <Users size={40} /> },
    { name: "Services", path: "/services", icon: <Server size={40} /> },
  ];

  return (
    <div
      className="flex flex-col items-center w-full shadow-lg transition-all duration-300"
      style={{
        backgroundColor: isDark ? "#0D1B2A" : "#DEDED0",
        color: isDark ? "#DEDED0" : "#0D1B2A",
        padding: "1rem 0",
      }}
    >
      {/* Title at the top */}
      <h1
        className="text-2xl font-bold mb-4"
        style={{ color: isDark ? "#DEDED0" : "#0D1B2A" }}
      >
        5G Monetization Platform
      </h1>

      {/* Navigation Links (icons only) */}
      <nav className="flex items-center gap-12">
        {navItems.map(({ name, path, icon }) => (
          <NavLink
            key={name}
            to={path}
            className={({ isActive }) =>
              `flex items-center justify-center px-4 py-3 rounded-md transition-colors duration-200 text-xl ${
                isActive ? "font-bold" : "hover:opacity-80"
              }`
            }
            style={({ isActive }) => ({
              backgroundColor: isActive
                ? isDark
                  ? "#1B263B"
                  : "#BABF8F"
                : "transparent",
              color: isActive
                ? "#BABF8F"
                : isDark
                ? "#DEDED0"
                : "#0D1B2A",
            })}
          >
            {icon}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;



















