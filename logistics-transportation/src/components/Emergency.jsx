import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import { ref, onValue, push, remove } from "firebase/database";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const emergencyTypes = [
  "Accident",
  "Engine Failure",
  "Medical Emergency",
  "Flat Tire",
  "Other",
];

const Emergency = () => {
  const [vehicles, setVehicles] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [lastAlertId, setLastAlertId] = useState(null); // Track last alert for notification

  // Fetch vehicles
  useEffect(() => {
    const vehiclesRef = ref(db, "vehicles");
    onValue(vehiclesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const formatted = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));
        setVehicles(formatted);
      }
    });
  }, []);

  // Fetch alerts
  useEffect(() => {
    const alertsRef = ref(db, "emergencyAlerts");
    onValue(alertsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const formatted = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));
        setAlerts(formatted.reverse());

        // 🔔 Trigger toast for new alert
        if (formatted[0]?.id !== lastAlertId) {
          const latest = formatted[0];
          toast.error(
            `🚨 ${latest.vehicleName} triggered ${latest.type} emergency!`,
            { position: "top-right", autoClose: 5000 }
          );
          setLastAlertId(latest.id);
        }
      }
    });
  }, [lastAlertId]);

  const triggerEmergency = (vehicle) => {
    const randomType =
      emergencyTypes[Math.floor(Math.random() * emergencyTypes.length)];

    const newAlert = {
      vehicleId: vehicle.id,
      vehicleName: vehicle.name || vehicle.model || "Unnamed Vehicle",
      driver: vehicle.driver || "Unknown",
      type: randomType,
      timestamp: new Date().toLocaleString(),
      location: {
        lat: (28.6139 + Math.random() * 0.01).toFixed(4),
        lng: (77.2090 + Math.random() * 0.01).toFixed(4),
      },
    };

    const alertsRef = ref(db, "emergencyAlerts");
    push(alertsRef, newAlert);
  };

  const clearAlert = (alertId) => {
    const alertRef = ref(db, `emergencyAlerts/${alertId}`);
    remove(alertRef);
  };

  return (

    // <div className="p-6 ml-64 bg-purple-200 min-h-screen">
      <>
      <h2 className="text-2xl font-bold text-purple-700 mb-6">Emergency Response</h2>

      {/* Vehicle List */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-4">Vehicles</h3>
        {vehicles.length === 0 ? (
          <p className="text-gray-500">No vehicles registered.</p>
        ) : (
          <ul className="space-y-4">
            {vehicles.map((vehicle) => (
              <li
                key={vehicle.id}
                className="p-4 border rounded-lg bg-white flex justify-between items-center"
              >
                <div>
                  <p><strong>{vehicle.name || vehicle.model}</strong></p>
                  <p className="text-sm text-gray-600">
                    Driver: {vehicle.driver || "Not Assigned"}
                  </p>
                </div>
                <button
                  onClick={() => triggerEmergency(vehicle)}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                >
                  🚨 Panic
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Active Alerts */}
      <div>
        <h3 className="text-xl font-semibold mb-4">Active Alerts</h3>
        {alerts.length === 0 ? (
          <p className="text-gray-500">No active emergencies.</p>
        ) : (
          <ul className="space-y-4">
            {alerts.map((alert) => (
              <li
                key={alert.id}
                className="p-4 border rounded-lg shadow bg-white flex justify-between items-start"
              >
                <div>
                  <p><strong>Vehicle:</strong> {alert.vehicleName}</p>
                  <p><strong>Driver:</strong> {alert.driver}</p>
                  <p><strong>Emergency:</strong> {alert.type}</p>
                  <p><strong>Location:</strong> {alert.location.lat}, {alert.location.lng}</p>
                  <p><strong>Time:</strong> {alert.timestamp}</p>
                </div>
                <button
                  onClick={() => clearAlert(alert.id)}
                  className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  ✅ Clear
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Toast Container */}
      <ToastContainer />
    {/* </div> */}
    </>
  );
};

export default Emergency;
