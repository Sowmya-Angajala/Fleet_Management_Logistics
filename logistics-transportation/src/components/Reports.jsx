// src/components/Reports.jsx
import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { ref, onValue } from "firebase/database";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const Reports = () => {
  const [tripData, setTripData] = useState([]);
  const [fuelData, setFuelData] = useState([]);
  const [driverPerformance, setDriverPerformance] = useState([]);
  const [alerts, setAlerts] = useState([]);

  // Fetch trips
  useEffect(() => {
    const tripsRef = ref(db, "tripLogs");
    onValue(tripsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const trips = Object.values(data).map((t) => ({
          vehicle: t.vehicleId,
          driver: t.driver,
          distance: parseFloat(t.distance),
          startTime: t.startTime,
        }));
        setTripData(trips);
      }
    });
  }, []);

  // Fetch fuel logs
  useEffect(() => {
    const fuelRef = ref(db, "fuelLogs");
    onValue(fuelRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const logs = [];
        Object.keys(data).forEach((vehicleId) => {
          Object.values(data[vehicleId]).forEach((log) => {
            logs.push({
              vehicle: vehicleId,
              fuelAdded: parseFloat(log.fuelAdded),
              distance: parseFloat(log.distance),
              inefficiency: log.inefficiency,
            });
          });
        });
        setFuelData(logs);
      }
    });
  }, []);

  // Calculate driver performance
  useEffect(() => {
    const perf = {};
    tripData.forEach((trip) => {
      if (!perf[trip.driver]) perf[trip.driver] = { trips: 0, totalDistance: 0 };
      perf[trip.driver].trips += 1;
      perf[trip.driver].totalDistance += trip.distance;
    });
    setDriverPerformance(
      Object.keys(perf).map((driver) => ({
        driver,
        trips: perf[driver].trips,
        avgDistance: (perf[driver].totalDistance / perf[driver].trips).toFixed(2),
      }))
    );
  }, [tripData]);

  // Fetch alerts (optional)
  useEffect(() => {
    const alertsRef = ref(db, "geofenceAlerts");
    onValue(alertsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const allAlerts = [];
        Object.values(data).forEach((vehicleAlerts) => {
          Object.values(vehicleAlerts).forEach((alert) => allAlerts.push(alert));
        });
        setAlerts(allAlerts);
      }
    });
  }, []);

  // Aggregate trips per day for line chart
  const tripsPerDay = tripData.reduce((acc, trip) => {
    const date = new Date(trip.startTime).toLocaleDateString();
    if (!acc[date]) acc[date] = 0;
    acc[date] += 1;
    return acc;
  }, {});
  const tripsChartData = Object.keys(tripsPerDay).map((date) => ({
    date,
    trips: tripsPerDay[date],
  }));

  return (
    // <div className="p-6 ml-64 bg-purple-200 min-h-screen">
    <>
      <h1 className="text-3xl font-bold text-purple-800 mb-6">Reports Dashboard</h1>

      {/* Trips Chart */}
      <div className="bg-white p-6 rounded shadow mb-6">
        <h2 className="text-xl font-semibold text-purple-700 mb-4">Trips per Day</h2>
        {tripsChartData.length === 0 ? (
          <p>No trip data available</p>
        ) : (
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={tripsChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="trips" stroke="#6b21a8" />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Fuel Efficiency */}
      <div className="bg-white p-6 rounded shadow mb-6">
        <h2 className="text-xl font-semibold text-purple-700 mb-4">Fuel Efficiency Alerts</h2>
        {fuelData.length === 0 ? (
          <p>No fuel logs available</p>
        ) : (
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={fuelData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="vehicle" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="fuelAdded" fill="#9333ea" name="Fuel Added (L)" />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Driver Performance */}
      <div className="bg-white p-6 rounded shadow mb-6">
        <h2 className="text-xl font-semibold text-purple-700 mb-4">Driver Performance</h2>
        {driverPerformance.length === 0 ? (
          <p>No driver performance data</p>
        ) : (
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={driverPerformance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="driver" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="trips" fill="#6b21a8" name="Trips Completed" />
              <Bar dataKey="avgDistance" fill="#c084fc" name="Avg Distance (km)" />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Alerts */}
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold text-purple-700 mb-4">Alerts</h2>
        {alerts.length === 0 ? (
          <p>No alerts</p>
        ) : (
          <ul className="space-y-2">
            {alerts.map((a, i) => (
              <li key={i} className="bg-red-100 text-red-800 p-2 rounded">
                {a.message} - {new Date(a.timestamp).toLocaleString()}
              </li>
            ))}
          </ul>
        )}
      </div>
      </>
    // </div>
  );
};

export default Reports;
