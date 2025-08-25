// src/pages/driver/AssignedTrips.jsx
import React from "react";

const AssignedTrips = () => {
  return (
    <div className="flex-1 p-6 bg-gray-100 h-screen">
      <h2 className="text-xl font-bold mb-4">Assigned Trips</h2>
      <div className="bg-white p-4 shadow rounded-xl">
        <p>Driver trips fetched from Realtime DB will appear here.</p>
      </div>
    </div>
  );
};

export default AssignedTrips;
