// src/components/Maintenance.jsx
import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import { ref, push, onValue, update } from "firebase/database";

const Maintenance = () => {
  const [maintenance, setMaintenance] = useState([]);
  const [form, setForm] = useState({
    vehicleId: "",
    task: "",
    date: "",
    status: "Pending",
  });

  // Fetch maintenance records
  useEffect(() => {
    const maintenanceRef = ref(db, "maintenance/");
    onValue(maintenanceRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const formatted = Object.entries(data).map(([id, value]) => ({
          id,
          ...value,
        }));
        setMaintenance(formatted);
      } else {
        setMaintenance([]);
      }
    });
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add maintenance record
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.vehicleId || !form.task || !form.date) {
      alert("Please fill all fields");
      return;
    }
    push(ref(db, "maintenance/"), form);
    setForm({ vehicleId: "", task: "", date: "", status: "Pending" });
  };

  // Mark as completed
  const markCompleted = (id) => {
    update(ref(db, `maintenance/${id}`), { status: "Completed" });
  };

  return (
    // <div className="p-6 ml-64 bg-purple-200 min-h-screen">
    <div>
      <h2 className="text-2xl font-bold mb-4 text-purple-700 bg-purple-200 ">Maintenance Scheduling</h2>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded shadow-md mb-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            name="vehicleId"
            value={form.vehicleId}
            onChange={handleChange}
            placeholder="Vehicle ID"
            className="border p-2 rounded"
          />
          <input
            type="text"
            name="task"
            value={form.task}
            onChange={handleChange}
            placeholder="Maintenance Task"
            className="border p-2 rounded"
          />
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <button
            type="submit"
            className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
          >
            Add
          </button>
        </div>
      </form>

      {/* Records Table */}
      <table className="w-full bg-white rounded shadow-md">
        <thead className="bg-purple-100">
          <tr>
            <th className="p-2 border">Vehicle ID</th>
            <th className="p-2 border">Task</th>
            <th className="p-2 border">Date</th>
            <th className="p-2 border">Status</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {maintenance.length > 0 ? (
            maintenance.map((m) => (
              <tr key={m.id}>
                <td className="p-2 border">{m.vehicleId}</td>
                <td className="p-2 border">{m.task}</td>
                <td className="p-2 border">{m.date}</td>
                <td
                  className={`p-2 border ${
                    m.status === "Completed"
                      ? "text-green-600"
                      : "text-yellow-600"
                  }`}
                >
                  {m.status}
                </td>
                <td className="p-2 border">
                  {m.status === "Pending" && (
                    <button
                      onClick={() => markCompleted(m.id)}
                      className="bg-green-500 text-white px-3 py-1 rounded"
                    >
                      Mark Completed
                    </button>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td className="p-2 border text-center" colSpan="5">
                No maintenance records
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
    // </div>
  );
};

export default Maintenance;
