import React from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";

const Navbar = ({ title }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login"); // redirect to login page
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  return (
    <div className="fixed top-0 right-0 p-4 z-50">
      <button
        onClick={handleLogout}
        className="flex items-center gap-2 bg-purple-200 hover:bg-purple-400 px-3 py-2 rounded transition"
      >
        <LogOut size={18} />
        Logout
      </button>
    </div>
  );
};

export default Navbar;
