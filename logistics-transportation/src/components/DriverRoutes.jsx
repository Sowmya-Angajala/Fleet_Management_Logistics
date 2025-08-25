import React from "react";
import { Routes, Route } from "react-router-dom";
import DriverDashboard from "./DriverDashboard";
import TripLogging from "./TripLogging";
import MyTrips from "./MyTrips";
import RouteOptimization from "./RouteOptimization";
import Reports from "./Reports";
import Settings from "./Settings";

const DriverRoutes = () => (
  <Routes>
    <Route index element={<DriverDashboard />} />          {/* /driver-dashboard */}
    <Route path="trip-logging" element={<TripLogging />} /> {/* /driver-dashboard/trip-logging */}
    <Route path="my-trips" element={<MyTrips />} />        {/* /driver-dashboard/my-trips */}
    <Route path="route-optimization" element={<RouteOptimization />} />
    <Route path="reports" element={<Reports />} />
    <Route path="profile" element={<Settings />} />
  </Routes>
);

export default DriverRoutes;
