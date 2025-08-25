// src/components/MyTrips.jsx
import React, { useEffect, useState } from "react";
import { onValue, ref } from "firebase/database";
import { db, auth } from "../firebase"; // ensure db is from initializeApp + getDatabase
import { MapPin, Calendar, Activity } from "lucide-react";

const MyTrips = () => {
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    // Assuming trips are stored at: drivers/{uid}/trips
    const tripsRef = ref(db, `drivers/${user.uid}/trips`);
    const unsubscribe = onValue(tripsRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        const tripsArray = Object.entries(data).map(([id, value]) => ({
          id,
          ...value,
        }));
        setTrips(tripsArray);
      } else {
        setTrips([]);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-purple-800">My Trips</h1>

      {trips.length === 0 ? (
        <p className="text-gray-600">No trips found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trips.map((trip) => (
            <div
              key={trip.id}
              className="bg-white shadow-md rounded-lg p-4 flex flex-col justify-between hover:shadow-lg transition"
            >
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="text-purple-600" />
                  <h2 className="font-semibold text-lg">
                    {trip.startLocation} → {trip.endLocation}
                  </h2>
                </div>
                <p className="text-sm text-gray-600 flex items-center gap-2">
                  <Calendar className="w-4 h-4" /> {trip.date || "N/A"}
                </p>
                <p className="text-sm text-gray-600 flex items-center gap-2">
                  <Activity className="w-4 h-4" /> Distance:{" "}
                  {trip.distance || "N/A"} km
                </p>
              </div>
              <div className="mt-4">
                <span
                  className={`px-3 py-1 text-sm rounded-full ${
                    trip.status === "completed"
                      ? "bg-green-100 text-green-700"
                      : trip.status === "ongoing"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {trip.status || "Unknown"}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyTrips;
