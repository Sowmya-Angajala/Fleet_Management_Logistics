import React, { useState, useEffect } from "react";
import { ref, push, onValue } from "firebase/database";
import { db } from "../firebase";

const FuelManagement = () => {
  const [vehicleId, setVehicleId] = useState("vehicle1"); // default vehicle
  const [fuelData, setFuelData] = useState({
    initialMileage: "",
    fuelAdded: "",
    distance: "",
  });
  const [logs, setLogs] = useState([]);

  const EXPECTED_KM_PER_LITER = 12; // Example expected efficiency

  // Load logs from Firebase whenever vehicleId changes
  useEffect(() => {
    const fuelRef = ref(db, `fuelLogs/${vehicleId}`);
    onValue(fuelRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const arr = Object.keys(data).map((key) => ({ id: key, ...data[key] }));
        setLogs(arr);
      } else {
        setLogs([]);
      }
    });
  }, [vehicleId]);

  const handleChange = (e) => {
    setFuelData({ ...fuelData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!vehicleId) return alert("Please select a vehicle!");

    const distance = parseFloat(fuelData.distance);
    const fuelAdded = parseFloat(fuelData.fuelAdded);
    const expectedFuelUsed = distance / EXPECTED_KM_PER_LITER;
    const inefficiency = fuelAdded > expectedFuelUsed;

    try {
      const fuelRef = ref(db, `fuelLogs/${vehicleId}`);
      await push(fuelRef, {
        ...fuelData,
        expectedFuelUsed,
        inefficiency,
        timestamp: new Date().toISOString(),
      });
      alert("Fuel log saved!");
      setFuelData({ initialMileage: "", fuelAdded: "", distance: "" });
    } catch (error) {
      console.error("Error saving fuel log:", error);
      alert("Failed to save fuel log.");
    }
  };

  return (
    <>
    {/* <div className="p-6 ml-64 bg-purple-200 min-h-screen"> */}
      <h1 className="text-2xl font-bold mb-4 text-purple-700">Fuel Management (Simulated)</h1>

      {/* Vehicle selection */}
      <div className="mb-4">
        <label className="font-semibold mr-2">Select Vehicle:</label>
        <select
          value={vehicleId}
          onChange={(e) => setVehicleId(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="vehicle1">Vehicle 1</option>
          <option value="vehicle2">Vehicle 2</option>
          <option value="vehicle3">Vehicle 3</option>
        </select>
      </div>

      {/* Fuel logging form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-md mb-6">
        <input
          type="number"
          name="initialMileage"
          placeholder="Initial Mileage (km)"
          value={fuelData.initialMileage}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="number"
          name="distance"
          placeholder="Distance Traveled (km)"
          value={fuelData.distance}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="number"
          name="fuelAdded"
          placeholder="Fuel Added (liters)"
          value={fuelData.fuelAdded}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <button type="submit" className="bg-purple-600 text-white px-4 py-2 rounded">
          Log Fuel
        </button>
      </form>

      {/* Fuel logs table */}
      <h2 className="text-xl font-semibold mb-2 text-purple-700">Fuel Logs</h2>
      <div className="overflow-x-auto max-w-full">
        <table className="min-w-full border border-purple-200">
          <thead className="bg-purple-100">
            <tr>
              <th className="border px-2 py-1">Mileage</th>
              <th className="border px-2 py-1">Distance</th>
              <th className="border px-2 py-1">Fuel Added</th>
              <th className="border px-2 py-1">Expected Fuel</th>
              <th className="border px-2 py-1">Inefficient?</th>
              <th className="border px-2 py-1">Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id} className={log.inefficiency ? "bg-red-100" : "bg-green-100"}>
                <td className="border px-2 py-1">{log.initialMileage}</td>
                <td className="border px-2 py-1">{log.distance}</td>
                <td className="border px-2 py-1">{log.fuelAdded}</td>
                <td className="border px-2 py-1">{log.expectedFuelUsed.toFixed(2)}</td>
                <td className="border px-2 py-1">{log.inefficiency ? "Yes" : "No"}</td>
                <td className="border px-2 py-1">{new Date(log.timestamp).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    {/* </div> */}
    </>
  );
};

export default FuelManagement;
