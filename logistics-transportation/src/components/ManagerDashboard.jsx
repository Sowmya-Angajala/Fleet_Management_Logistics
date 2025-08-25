import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import { ref, onValue } from "firebase/database";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { Truck, Users, BarChart2, AlertCircle, Map, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

// Fix Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

const ManagerDashboard = () => {
  const navigate = useNavigate();

  // State
  const [vehicles, setVehicles] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [trips, setTrips] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [fuelLogs, setFuelLogs] = useState([]);
  const [driverPerf, setDriverPerf] = useState([]);

  // Fetch Vehicles
  useEffect(() => {
    const vehicleRef = ref(db, "vehicles");
    onValue(vehicleRef, (snapshot) => {
      const data = snapshot.val();
      setVehicles(data ? Object.keys(data).map((k) => ({ id: k, ...data[k] })) : []);
    });
  }, []);

  // Fetch Drivers
  useEffect(() => {
    const driverRef = ref(db, "drivers");
    onValue(driverRef, (snapshot) => {
      const data = snapshot.val();
      setDrivers(data ? Object.keys(data).map((k) => ({ id: k, ...data[k] })) : []);
    });
  }, []);

  // Fetch Trips
  useEffect(() => {
    const tripsRef = ref(db, "tripLogs");
    onValue(tripsRef, (snapshot) => {
      const data = snapshot.val();
      const tripArr = data ? Object.keys(data).map((k) => ({ id: k, ...data[k] })) : [];
      setTrips(tripArr);

      // Compute driver performance
      const perf = {};
      tripArr.forEach((trip) => {
        if (!perf[trip.driver]) perf[trip.driver] = 0;
        perf[trip.driver] += parseFloat(trip.distance || 0);
      });
      setDriverPerf(Object.entries(perf).map(([driver, distance]) => ({ driver, distance })));
    });
  }, []);

  // Fetch Alerts (Geofence)
  useEffect(() => {
    const alertRef = ref(db, "geofenceAlerts");
    onValue(alertRef, (snapshot) => {
      const data = snapshot.val();
      const alertList = [];
      if (data) {
        Object.values(data).forEach((vehAlerts) => {
          Object.values(vehAlerts).forEach((a) => alertList.push(a.message));
        });
      }
      setAlerts(alertList);
    });
  }, []);

  // Fetch Fuel Logs
  useEffect(() => {
    const fuelRef = ref(db, "fuelLogs");
    onValue(fuelRef, (snapshot) => {
      const data = snapshot.val();
      const logs = [];
      if (data) {
        Object.values(data).forEach((vehLogs) => {
          Object.values(vehLogs).forEach((log) => logs.push(log));
        });
      }
      setFuelLogs(logs);
    });
  }, []);

  // Quick Stats
  const stats = [
    { label: "Total Vehicles", value: vehicles.length, icon: Truck, color: "bg-purple-800" },
    { label: "Total Drivers", value: drivers.length, icon: Users, color: "bg-purple-800" },
    { label: "Trips Today", value: trips.length, icon: BarChart2, color: "bg-purple-800" },
    { label: "Alerts", value: alerts.length, icon: AlertCircle, color: "bg-red-600" },
  ];

  // Quick navigation buttons
  const quickNav = [
    { label: "Vehicles", path: "/vehicles", icon: Truck },
    { label: "Drivers", path: "/drivers", icon: Users },
    { label: "Tracking", path: "/tracking", icon: Map },
    { label: "Trips", path: "/triplog", icon: BarChart2 },
    { label: "Fuel Logs", path: "/fuel", icon: BarChart2 },
  ];

  return (
    // <div className="p-6 ml-64 bg-purple-200 min-h-screen">
      <>
      <Navbar title ="Logout" />
      <h1 className="text-3xl font-bold text-purple-800 mb-6">Manager Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((s) => (
          <div key={s.label} className={`p-1 rounded shadow text-white flex items-center gap-4 ${s.color}`}>
            <s.icon size={40} />
            <div>
              <div className="text-lg font-semibold">{s.value}</div>
              <div className="text-sm">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Navigation */}
      <div className="flex gap-4 mb-6">
        {quickNav.map((nav) => (
          <button
            key={nav.label}
            onClick={() => navigate(nav.path)}
            className="bg-purple-400 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-purple-500 transition"
          >
            {React.createElement(nav.icon, { size: 20 })}
            {nav.label}
            <ChevronRight size={16} />
          </button>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Driver Performance Chart */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold mb-4 text-purple-700">Driver Performance (Distance)</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={driverPerf}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="driver" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="distance" stroke="#6b21a8" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Fuel Efficiency Chart */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold mb-4 text-purple-700">Fuel Efficiency (Last Logs)</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart
              data={fuelLogs.map((log, idx) => ({
                name: `Log ${idx + 1}`,
                efficiency: log.distance / log.fuelAdded,
              }))}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="efficiency" stroke="#9333ea" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Mini Map */}
      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-xl font-semibold mb-4 text-purple-700">Vehicle Positions</h2>
        <MapContainer
          center={[17.385, 78.486]}
          zoom={6}
          style={{ height: "300px", width: "100%" }}
          scrollWheelZoom={true}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          {vehicles.map((v, idx) => (
            <Marker
              key={v.id}
              position={[v.lat || 17.385 + idx * 0.01, v.lng || 78.486 + idx * 0.01]}
            >
              <Popup>
                {v.make} {v.model} - {v.plate}
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    {/* </div> */}
    </>
  );
};

export default ManagerDashboard;
