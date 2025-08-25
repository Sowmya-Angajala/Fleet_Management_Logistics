import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { db } from "../firebase";
import { ref, onValue } from "firebase/database";

const Dashboard = () => {
  const { logout, currentUser } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState([
    { label: "Vehicles", value: 0 },
    { label: "Drivers", value: 0 },
    { label: "Trips Today", value: 0 },
    { label: "Alerts", value: 0 },
  ]);

  const [efficiencyData, setEfficiencyData] = useState([
    { month: "Jan", efficiency: 80 },
    { month: "Feb", efficiency: 75 },
    { month: "Mar", efficiency: 90 },
    { month: "Apr", efficiency: 85 },
    { month: "May", efficiency: 88 },
  ]);

  useEffect(() => {
    const vehicleRef = ref(db, "vehicles/");
    onValue(vehicleRef, (snapshot) => {
      const count = snapshot.val() ? Object.keys(snapshot.val()).length : 0;
      setStats((prev) => [{ ...prev[0], value: count }, prev[1], prev[2], prev[3]]);
    });

    const driverRef = ref(db, "drivers/");
    onValue(driverRef, (snapshot) => {
      const count = snapshot.val() ? Object.keys(snapshot.val()).length : 0;
      setStats((prev) => [prev[0], { ...prev[1], value: count }, prev[2], prev[3]]);
    });

    const tripsRef = ref(db, "trips/");
    onValue(tripsRef, (snapshot) => {
      const trips = snapshot.val() || {};
      const today = new Date().toISOString().split("T")[0];
      const tripsToday = Object.values(trips).filter((t) => t.date === today).length;
      setStats((prev) => [prev[0], prev[1], { ...prev[2], value: tripsToday }, prev[3]]);
    });

    const maintenanceRef = ref(db, "maintenance/");
    onValue(maintenanceRef, (snapshot) => {
      const pending = snapshot.val() ? Object.keys(snapshot.val()).length : 0;
      setStats((prev) => [prev[0], prev[1], prev[2], { ...prev[3], value: pending }]);
    });
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (err) {
      console.error("Logout error:", err.message);
    }
  };

  const fleetSections = [
    { label: "Vehicle Management", desc: "Add/manage vehicles & track statuses.", path: "/vehicles" },
    { label: "Driver Management", desc: "Manage driver profiles & performance.", path: "/drivers" },
    { label: "Maintenance", desc: "Schedule and view maintenance history.", path: "/maintenance" },
    { label: "Reports", desc: "View analytics & performance reports.", path: "/reports" },
  ];

  return (
    <div className="min-h-screen bg-purple-50 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-purple-800">Dashboard</h1>
          <p className="text-purple-700">
            Welcome, <strong>{currentUser?.email}</strong>!
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="bg-purple-600 text-white px-4 py-2 rounded shadow hover:bg-purple-700 transition"
        >
          Logout
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="p-4 bg-white rounded shadow text-center hover:bg-purple-100 transition">
            <h3 className="text-2xl font-bold text-purple-800">{stat.value}</h3>
            <p className="text-purple-700">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Efficiency Chart */}
      <div className="p-6 bg-white border rounded shadow mb-8">
        <h2 className="text-lg font-semibold mb-4 text-purple-800">Fuel Efficiency Trend</h2>
        <div style={{ width: "100%", height: 300 }}>
          <ResponsiveContainer>
            <LineChart data={efficiencyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" stroke="#7C3AED" />
              <YAxis domain={[60, 100]} stroke="#7C3AED" />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="efficiency"
                stroke="#7C3AED"
                strokeWidth={2}
                dot={{ r: 5 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Fleet Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {fleetSections.map((section, idx) => (
          <div
            key={idx}
            onClick={() => navigate(section.path)}
            className="p-4 bg-white border rounded shadow hover:bg-purple-100 cursor-pointer transition"
          >
            <h3 className="text-lg font-bold text-purple-800">{section.label}</h3>
            <p className="text-purple-700">{section.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
