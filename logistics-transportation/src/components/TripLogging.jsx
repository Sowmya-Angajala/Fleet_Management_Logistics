// src/components/TripLogging.jsx
import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import { ref, push, onValue } from "firebase/database";

const TripLogging = () => {
  const [vehicles, setVehicles] = useState([]);
  const [trips, setTrips] = useState([]);
  const [tripData, setTripData] = useState({
    vehicleId: "",
    driver: "",
    purpose: "",
    startTime: "",
    endTime: "",
    distance: "",
  });

  // Fetch vehicles from Firebase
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

  // Fetch trips from Firebase
  useEffect(() => {
    const tripsRef = ref(db, "tripLogs");
    onValue(tripsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const formatted = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));
        setTrips(formatted.reverse());
      }
    });
  }, []);

  const handleChange = (e) => {
    setTripData({ ...tripData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!tripData.vehicleId || !tripData.driver || !tripData.startTime || !tripData.endTime || !tripData.distance) {
      alert("Please fill all required fields.");
      return;
    }
    const tripsRef = ref(db, "tripLogs");
    push(tripsRef, tripData);
    alert("Trip logged successfully!");
    setTripData({
      vehicleId: "",
      driver: "",
      purpose: "",
      startTime: "",
      endTime: "",
      distance: "",
    });
  };

  return (
    // <div className="p-6 ml-64 bg-purple-200 min-h-screen">
      <>
      <h2 className="text-2xl font-bold text-purple-700 mb-6">Trip Logging</h2>

      {/* Trip Logging Form */}
      <form onSubmit={handleSubmit} className="mb-8 bg-white p-6 rounded shadow space-y-4">
        <div>
          <label className="block font-semibold mb-1">Vehicle</label>
          <select
            name="vehicleId"
            value={tripData.vehicleId}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          >
            <option value="">Select Vehicle</option>
            {vehicles.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name || v.model}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-semibold mb-1">Driver Name</label>
          <input
            type="text"
            name="driver"
            value={tripData.driver}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="Driver Name"
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">Purpose</label>
          <input
            type="text"
            name="purpose"
            value={tripData.purpose}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="Trip Purpose"
          />
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block font-semibold mb-1">Start Time</label>
            <input
              type="datetime-local"
              name="startTime"
              value={tripData.startTime}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          </div>
          <div className="flex-1">
            <label className="block font-semibold mb-1">End Time</label>
            <input
              type="datetime-local"
              name="endTime"
              value={tripData.endTime}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          </div>
        </div>

        <div>
          <label className="block font-semibold mb-1">Distance (km)</label>
          <input
            type="number"
            name="distance"
            value={tripData.distance}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="Distance in km"
          />
        </div>

        <button
          type="submit"
          className="px-6 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
        >
          Log Trip
        </button>
      </form>

      {/* Trip Logs Table */}
      <div className="bg-white p-6 rounded shadow">
        <h3 className="text-xl font-semibold mb-4">Logged Trips</h3>
        {trips.length === 0 ? (
          <p className="text-gray-500">No trips logged yet.</p>
        ) : (
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-purple-200">
                <th className="border px-4 py-2">Vehicle</th>
                <th className="border px-4 py-2">Driver</th>
                <th className="border px-4 py-2">Purpose</th>
                <th className="border px-4 py-2">Start Time</th>
                <th className="border px-4 py-2">End Time</th>
                <th className="border px-4 py-2">Distance (km)</th>
              </tr>
            </thead>
            <tbody>
              {trips.map((trip) => (
                <tr key={trip.id}>
                  <td className="border px-4 py-2">{vehicles.find(v => v.id === trip.vehicleId)?.name || "N/A"}</td>
                  <td className="border px-4 py-2">{trip.driver}</td>
                  <td className="border px-4 py-2">{trip.purpose}</td>
                  <td className="border px-4 py-2">{trip.startTime}</td>
                  <td className="border px-4 py-2">{trip.endTime}</td>
                  <td className="border px-4 py-2">{trip.distance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
};

export default TripLogging;
