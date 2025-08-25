import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapPin, Droplet, Activity, AlertTriangle, LogOut } from "lucide-react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase"; // make sure auth is exported from firebase.js
import { useNavigate } from "react-router-dom";

// Fix Leaflet's default marker issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// Reusable card
const Card = ({ children }) => (
  <div className="bg-white shadow-md rounded-lg p-4 w-full">{children}</div>
);

const CardContent = ({ children }) => (
  <div className="text-gray-700">{children}</div>
);

const DriverDashboard = () => {
  const navigate = useNavigate();

  // Temporary simulated coordinates (later replace with Firebase data)
  const [locations] = useState([
    { id: 1, name: "Trip Start", coords: [12.9716, 77.5946] }, // Bangalore
    { id: 2, name: "Checkpoint", coords: [13.0827, 80.2707] }, // Chennai
    { id: 3, name: "Destination", coords: [17.385, 78.4867] }, // Hyderabad
  ]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (err) {
      console.error("Logout failed:", err.message);
    }
  };

  return (
    <div className="flex-1 bg-gray-50 min-h-screen">
      {/* Navbar */}
      <div className="flex items-center justify-between bg-purple-800 px-6 py-4 text-white shadow-md">
        <h1 className="text-2xl font-bold">Driver Dashboard</h1>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-purple-400 hover:bg-purple-900 px-4 py-2 rounded-md transition"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>

      <div className="p-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <Card>
            <CardContent>
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="text-blue-500" />
                <h2 className="font-semibold text-lg">Trips</h2>
              </div>
              <p>5 Trips Completed</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <div className="flex items-center gap-2 mb-2">
                <Droplet className="text-green-500" />
                <h2 className="font-semibold text-lg">Fuel Usage</h2>
              </div>
              <p>120L Consumed</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <div className="flex items-center gap-2 mb-2">
                <Activity className="text-purple-500" />
                <h2 className="font-semibold text-lg">Performance</h2>
              </div>
              <p>Rating: ★★★★☆</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="text-red-500" />
                <h2 className="font-semibold text-lg">Alerts</h2>
              </div>
              <p>No Current Issues</p>
            </CardContent>
          </Card>
        </div>

        {/* Map Section */}
        <Card>
          <CardContent>
            <h2 className="text-xl font-semibold mb-4">Trip Map</h2>
            <div className="w-full h-96 rounded-lg overflow-hidden">
              <MapContainer
                center={[15.9129, 79.74]} // Centered on India
                zoom={5}
                style={{ height: "100%", width: "100%" }}
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                />
                {locations.map((loc) => (
                  <Marker key={loc.id} position={loc.coords}>
                    <Popup>{loc.name}</Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DriverDashboard;
