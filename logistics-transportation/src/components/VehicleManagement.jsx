import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import { ref, push, onValue, remove, update } from "firebase/database";

const VehicleManagement = () => {
  const [vehicles, setVehicles] = useState([]);
  const [form, setForm] = useState({
    make: "",
    model: "",
    plate: "",
    year: "",
    mileage: "",
    status: "Active",
  });
  const [editingId, setEditingId] = useState(null);

  // Fetch vehicles
  useEffect(() => {
    const vehicleRef = ref(db, "vehicles/");
    onValue(vehicleRef, (snapshot) => {
      const data = snapshot.val();
      const vehicleList = data
        ? Object.keys(data).map((key) => ({ id: key, ...data[key] }))
        : [];
      setVehicles(vehicleList);
    });
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleAddVehicle = () => {
    if (form.make && form.model && form.plate) {
      push(ref(db, "vehicles/"), form);
      setForm({
        make: "",
        model: "",
        plate: "",
        year: "",
        mileage: "",
        status: "Active",
      });
    }
  };

  const handleRemoveVehicle = (id) => remove(ref(db, "vehicles/" + id));

  const handleEditVehicle = (vehicle) => {
    setEditingId(vehicle.id);
    setForm(vehicle);
  };

  const handleUpdateVehicle = () => {
    if (editingId) {
      update(ref(db, "vehicles/" + editingId), form);
      setEditingId(null);
      setForm({
        make: "",
        model: "",
        plate: "",
        year: "",
        mileage: "",
        status: "Active",
      });
    }
  };

  // Fleet Stats
  const totalVehicles = vehicles.length;
  const underMaintenance = vehicles.filter(
    (v) => v.status === "Maintenance"
  ).length;
  const totalMileage = vehicles.reduce(
    (sum, v) => sum + (parseInt(v.mileage) || 0),
    0
  );

  return (
    
    <div className="min-h-screen bg-purple-200 p-6">
      <h1 className="text-3xl font-bold mb-6 text-purple-800">
        Vehicle Management
      </h1>

      {/* Fleet Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 ">
        <div className="bg-white p-4 rounded shadow text-center ">
          <h3 className="text-lg font-semibold text-purple-700 ">Total Vehicles</h3>
          <p className="text-2xl font-bold text-purple-800 ">{totalVehicles}</p>
        </div>
        <div className="bg-white p-4 rounded shadow text-center">
          <h3 className="text-lg font-semibold text-purple-700">Under Maintenance</h3>
          <p className="text-2xl font-bold text-purple-800">{underMaintenance}</p>
        </div>
        <div className="bg-white p-4 rounded shadow text-center">
          <h3 className="text-lg font-semibold text-purple-700">Total Mileage</h3>
          <p className="text-2xl font-bold text-purple-800">{totalMileage} km</p>
        </div>
      </div>

      {/* Add / Edit Vehicle */}
      <div className="mb-6 p-6 bg-white rounded shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-purple-700">
          {editingId ? "Edit Vehicle" : "Add New Vehicle"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          <input
            type="text"
            name="make"
            placeholder="Make"
            value={form.make}
            onChange={handleChange}
            className="border rounded p-2 w-full focus:ring-2 focus:ring-purple-400 "
          />
          <input
            type="text"
            name="model"
            placeholder="Model"
            value={form.model}
            onChange={handleChange}
            className="border rounded p-2 w-full focus:ring-2 focus:ring-purple-400"
          />
          <input
            type="text"
            name="plate"
            placeholder="License Plate"
            value={form.plate}
            onChange={handleChange}
            className="border rounded p-2 w-full focus:ring-2 focus:ring-purple-400"
          />
          <input
            type="number"
            name="year"
            placeholder="Year"
            value={form.year}
            onChange={handleChange}
            className="border rounded p-2 w-full focus:ring-2 focus:ring-purple-400"
          />
          <input
            type="number"
            name="mileage"
            placeholder="Mileage (km)"
            value={form.mileage}
            onChange={handleChange}
            className="border rounded p-2 w-full focus:ring-2 focus:ring-purple-400"
          />
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="border rounded p-2 w-full focus:ring-2 focus:ring-purple-400"
          >
            <option value="Active">Active</option>
            <option value="Maintenance">Maintenance</option>
          </select>
        </div>
        {editingId ? (
          <button
            onClick={handleUpdateVehicle}
            className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition"
          >
            Update Vehicle
          </button>
        ) : (
          <button
            onClick={handleAddVehicle}
            className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition"
          >
            Add Vehicle
          </button>
        )}
      </div>

      {/* Vehicle List */}
      <div className="p-6 bg-white rounded shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-purple-700">Fleet List</h2>
        {vehicles.length === 0 ? (
          <p className="text-purple-500">No vehicles added yet.</p>
        ) : (
          <ul className="space-y-2">
            {vehicles.map((v) => (
              <li
                key={v.id}
                className="flex justify-between items-center p-3 border rounded hover:bg-purple-100 transition"
              >
                <span className="text-purple-800">
                  {v.make} {v.model} ({v.year}) - {v.plate} | {v.mileage} km |{" "}
                  {v.status}
                </span>
                <div className="space-x-2">
                  <button
                    onClick={() => handleEditVehicle(v)}
                    className="bg-purple-500 text-white px-3 py-1 rounded hover:bg-purple-600 transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleRemoveVehicle(v.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default VehicleManagement;
