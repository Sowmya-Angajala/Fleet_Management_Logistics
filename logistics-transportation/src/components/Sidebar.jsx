import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Menu,
  X,
  Truck,
  Users,
  Wrench,
  BarChart2,
  Map,
  Activity,
  Droplet,
  GitBranch,
  AlertTriangle,
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext"; // ✅ import auth hook

const Sidebar = () => {
  const [open, setOpen] = useState(true);
  const { role, currentUser } = useAuth(); // ✅ get user + role
    if (!currentUser) return null; // 🚀 Hide sidebar if not logged in


  // Manager nav items
  const managerNav = [
    { name: "Dashboard", path: "/manager-dashboard", icon: BarChart2 },
    { name: "Vehicle Management", path: "/vehicles", icon: Truck },
    { name: "Driver Management", path: "/drivers", icon: Users },
    { name: "Maintenance", path: "/maintenance", icon: Wrench },
    { name: "Reports", path: "/reports", icon: BarChart2 },
    { name: "Tracking", path: "/tracking", icon: Map },
    { name: "Route Optimization", path: "/routes", icon: GitBranch },
    { name: "Fuel Management", path: "/fuel", icon: Droplet },
    { name: "Trip Logging", path: "/triplog", icon: Activity },
    { name: "Emergency", path: "/emergency", icon: AlertTriangle },
  ];

  // Driver nav items
  const driverNav = [
    { name: "Dashboard", path: "/driver-dashboard", icon: BarChart2 },
    { name: "My Trips", path: "/driver-trips", icon: Activity },
    { name: "Fuel Logs", path: "/driver-fuel", icon: Droplet },
    { name: "Support", path: "/driver-support", icon: AlertTriangle },
  ];

  // Pick items dynamically
  const navItems = role === "manager" ? managerNav : driverNav;

  return (
    <div>
      {/* Toggle button for mobile */}
      <button
        onClick={() => setOpen(!open)}
        className="lg:hidden absolute top-4 left-4 z-50 text-white bg-purple-600 p-2 rounded"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      <div
        className={`bg-purple-900 text-white h-screen transition-all duration-300 
        ${open ? "w-64" : "w-16"} hidden lg:block`}
      >
        <div className="p-4 text-xl font-bold">🚛 FleetPro</div>

        {/* show logged-in user */}
        {currentUser && (
          <p className="px-4 text-sm text-purple-300">
            {currentUser.email} <br />
            Role: {role}
          </p>
        )}

        <ul className="mt-4">
          {navItems.map(({ name, path, icon: Icon }) => (
            <li key={name}>
              <NavLink
                to={path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-2 hover:bg-purple-700 transition 
                  ${isActive ? "bg-purple-600" : ""}`
                }
              >
                <Icon size={20} />
                {open && <span>{name}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
