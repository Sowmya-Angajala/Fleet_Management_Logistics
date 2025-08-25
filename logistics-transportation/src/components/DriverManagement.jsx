import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import { ref, push, onValue, remove } from "firebase/database";

const DriverManagement = () => {
  const [drivers, setDrivers] = useState([]);
  const [form, setForm] = useState({ name: "", license: "", phone: "" });

  // Fetch drivers
  useEffect(() => {
    const driverRef = ref(db, "drivers/");
    onValue(driverRef, (snapshot) => {
      const data = snapshot.val();
      const driverList = data
        ? Object.keys(data).map((key) => ({ id: key, ...data[key] }))
        : [];
      setDrivers(driverList);
    });
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleAddDriver = () => {
    if (form.name && form.license && form.phone) {
      push(ref(db, "drivers/"), form);
      setForm({ name: "", license: "", phone: "" });
    }
  };

  const handleRemoveDriver = (id) => remove(ref(db, "drivers/" + id));

  return (
    <div className="min-h-screen bg-purple-200 p-6">
      <h1 className="text-3xl font-bold mb-6 text-purple-800">Driver Management</h1>
      <div className="mb-8 p-6 bg-white rounded shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-purple-700">Add New Driver</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="border rounded p-2 w-full focus:ring-2 focus:ring-purple-400"
          />
          <input
            type="text"
            name="license"
            placeholder="License Number"
            value={form.license}
            onChange={handleChange}
            className="border rounded p-2 w-full focus:ring-2 focus:ring-purple-400"
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            className="border rounded p-2 w-full focus:ring-2 focus:ring-purple-400"
          />
        </div>
        <button
          onClick={handleAddDriver}
          className="bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700 transition"
        >
          Add Driver
        </button>
      </div>

      {/* Driver List */}
      <div className="p-6 bg-white rounded shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-purple-700">Driver List</h2>
        {drivers.length === 0 ? (
          <p className="text-purple-500">No drivers added yet.</p>
        ) : (
          <ul className="space-y-3">
            {drivers.map((driver) => (
              <li
                key={driver.id}
                className="flex justify-between items-center p-4 border rounded hover:bg-purple-100 transition"
              >
                <div className="text-purple-800">
                  <p className="font-medium">{driver.name}</p>
                  <p className="text-sm">License: {driver.license} | Phone: {driver.phone}</p>
                </div>
                <button
                  onClick={() => handleRemoveDriver(driver.id)}
                  className="bg-purple-600 text-white px-4 py-1 rounded hover:bg-purple-700 transition"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default DriverManagement;
