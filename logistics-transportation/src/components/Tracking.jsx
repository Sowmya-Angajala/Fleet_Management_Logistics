import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

import { db } from "../firebase";
import { ref, onValue, set, push } from "firebase/database";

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

const Tracking = () => {
  const [vehicles, setVehicles] = useState({
    vehicle1: { name: "Truck 101", lat: 17.385, lng: 78.486 },
    vehicle2: { name: "Van 202", lat: 17.686, lng: 83.218 },
  });

  const [alerts, setAlerts] = useState([]);

  const geofences = [
    { id: "zone1", lat: 17.385, lng: 78.486, radius: 50000, name: "Hyderabad Zone" },
    { id: "zone2", lat: 17.686, lng: 83.218, radius: 50000, name: "Vizag Zone" },
  ];

  // Load vehicle positions from Firebase
  useEffect(() => {
    const vehicleRef = ref(db, "vehiclePositions/");
    onValue(vehicleRef, (snapshot) => {
      const data = snapshot.val();
      if (data) setVehicles(data);
    });
  }, []);

  // Check geofence and store alert in Firebase if outside
  const checkGeofence = (vehicleId, vehicle) => {
    const outOfBounds = geofences.every(
      (zone) =>
        getDistance(vehicle.lat, vehicle.lng, zone.lat, zone.lng) > zone.radius
    );

    if (outOfBounds) {
      const alertMessage = `${vehicle.name} exited all geofenced areas at ${new Date().toLocaleTimeString()}`;

      // Show in UI
      setAlerts((prev) => [...prev, alertMessage]);

      // Push to Firebase
      push(ref(db, `geofenceAlerts/${vehicleId}`), {
        message: alertMessage,
        timestamp: new Date().toISOString(),
      });
    }
  };

  const getDistance = (lat1, lng1, lat2, lng2) => {
    const R = 6371000; // meters
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLng / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  // Update vehicle location manually
  const handleUpdate = (vehicleId) => {
    const lat = parseFloat(prompt("Enter new latitude:"));
    const lng = parseFloat(prompt("Enter new longitude:"));
    if (!isNaN(lat) && !isNaN(lng)) {
      const updatedVehicles = {
        ...vehicles,
        [vehicleId]: { ...vehicles[vehicleId], lat, lng },
      };
      setVehicles(updatedVehicles);

      // Persist vehicle location
      set(ref(db, `vehiclePositions/${vehicleId}`), updatedVehicles[vehicleId]);

      // Check geofence and save alert if necessary
      checkGeofence(vehicleId, updatedVehicles[vehicleId]);
    }
  };

  return (
    // <div className="p-6 ml-64 bg-purple-200 min-h-screen">
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4 text-purple-700">
        Vehicle Tracking with Geofencing & Alerts
      </h1>

      {/* Alerts */}
      <div className="mb-4">
        {alerts.map((alert, idx) => (
          <div key={idx} className="bg-red-200 text-red-800 p-2 mb-1 rounded">
            {alert}
          </div>
        ))}
      </div>

      <MapContainer
        center={[17.385, 78.486]}
        zoom={6}
        scrollWheelZoom={true}
        style={{ height: "500px", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />

        {/* Geofence circles */}
        {geofences.map((zone) => (
          <Circle
            key={zone.id}
            center={[zone.lat, zone.lng]}
            radius={zone.radius}
            pathOptions={{ color: "purple", fillOpacity: 0.1 }}
          />
        ))}

        {/* Vehicle markers */}
        {Object.keys(vehicles).map((id) => (
          <Marker key={id} position={[vehicles[id].lat, vehicles[id].lng]}>
            <Popup>
              <div className="flex flex-col gap-2">
                <span className="font-semibold">{vehicles[id].name}</span>
                <button
                  className="bg-purple-600 text-white px-2 py-1 rounded text-sm"
                  onClick={() => handleUpdate(id)}
                >
                  Update Location
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
    // </div>
  );
};

export default Tracking;
