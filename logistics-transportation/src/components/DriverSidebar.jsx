// src/components/DriverSidebar.jsx
import React from "react";
import { NavLink, useLocation } from "react-router-dom";

const DriverSidebar = () => {
  const location = useLocation();

  const navItems = [
    { name: "Dashboard", path: "/driver-dashboard" },
    { name: "Trip Logging", path: "/driver-dashboard/trip-logging" },
    { name: "My Trips", path: "/driver-dashboard/my-trips" },
    { name: "Route Optimization", path: "/driver-dashboard/route-optimization" },
    { name: "Reports", path: "/driver-dashboard/reports" },
    { name: "Profile", path: "/driver-dashboard/profile" },
  ];

  // Active link checker for nested routes
  const isActiveLink = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + "/");
  };

  return (
    <div className="w-64 h-screen bg-purple-800 text-white flex flex-col">
      <h2 className="text-2xl font-bold p-4 border-b border-purple-600">
        Driver Panel
      </h2>
      <nav className="flex-1 p-4 space-y-3">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/driver-dashboard"} // exact match for main dashboard
            className={({ isActive }) =>
              `block p-2 rounded-lg transition ${
                isActive || isActiveLink(item.path)
                  ? "bg-purple-600 text-white"
                  : "hover:bg-purple-700 text-gray-200"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default DriverSidebar;
