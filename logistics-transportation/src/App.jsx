// src/App.jsx
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useAuth } from "./contexts/AuthContext";

import Register from "./components/Register";
import Login from "./components/Login";
import VehicleManagement from "./components/VehicleManagement";
import DriverManagement from "./components/DriverManagement";
import Maintenance from "./components/Maintenance";
import Reports from "./components/Reports";
import Sidebar from "./components/Sidebar";
import RouteOptimization from "./components/RouteOptimization";
import TripLogging from "./components/TripLogging";
import Tracking from "./components/Tracking";
import FuelManagement from "./components/FuelManagement";
import Emergency from "./components/Emergency";
import Settings from "./components/Settings";
import ManagerDashboard from "./components/ManagerDashboard";
import DriverDashboard from "./components/DriverDashboard";
import Home from "./components/Home";

function App() {
  const { currentUser, role } = useAuth();

  return (
    <Router>
      <div className="flex h-screen">
        {/* Sidebar only after login */}
        {currentUser && <Sidebar />}

        {/* Main content */}
        <div className="flex-1 bg-purple-50 p-6 overflow-y-auto">
          <Routes>
            {/* Public routes */}
            <Route
              path="/login"
              element={
                !currentUser ? (
                  <Login />
                ) : role === "manager" ? (
                  <Navigate to="/manager-dashboard" />
                ) : (
                  <Navigate to="/driver-dashboard" />
                )
              }
            />

            <Route
              path="/"
              element={
                currentUser ? (
                  role === "manager" ? (
                    <Navigate to="/manager-dashboard" />
                  ) : (
                    <Navigate to="/driver-dashboard" />
                  )
                ) : (
                  <Home />
                )
              }
            />

            <Route
              path="/register"
              element={!currentUser ? <Register /> : <Navigate to="/" />}
            />

            {/* Protected routes */}
            {currentUser && (
              <>
                {/* Manager Dashboard */}
                <Route
                  path="/manager-dashboard/*"
                  element={
                    role === "manager" ? (
                      <ManagerDashboard />
                    ) : (
                      <Navigate to="/driver-dashboard" />
                    )
                  }
                />

                {/* Driver Dashboard */}
                <Route
                  path="/driver-dashboard/*"
                  element={
                    role === "driver" ? (
                      <DriverDashboard />
                    ) : (
                      <Navigate to="/manager-dashboard" />
                    )
                  }
                />

                {/* Driver-specific routes */}
                {role === "driver" && (
                  <>
                    <Route path="/driver-trips" element={<TripLogging />} />
                    <Route path="/driver-fuel" element={<FuelManagement />} />
                    <Route path="/driver-support" element={<Emergency />} />
                  </>
                )}

                {/* Other protected routes */}
                <Route path="/vehicles" element={<VehicleManagement />} />
                <Route path="/drivers" element={<DriverManagement />} />
                <Route path="/maintenance" element={<Maintenance />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/routes" element={<RouteOptimization />} />
                <Route path="/tracking" element={<Tracking />} />
                <Route path="/fuel" element={<FuelManagement />} />
                <Route path="/triplog" element={<TripLogging />} />
                <Route path="/emergency" element={<Emergency />} />
                <Route path="/settings" element={<Settings />} />
              </>
            )}

            {/* Default home */}
            <Route
              path="/"
              element={
                currentUser ? (
                  role === "manager" ? (
                    <Navigate to="/manager-dashboard" />
                  ) : (
                    <Navigate to="/driver-dashboard" />
                  )
                ) : (
                  <div className="text-center mt-32">
                    <h1 className="text-4xl font-bold mb-6">
                      Welcome to FleetPro
                    </h1>
                    <p className="mb-6">
                      Track your vehicles, drivers and manage your fleet
                      efficiently.
                    </p>
                    <a
                      href="/login"
                      className="bg-purple-500 text-white px-6 py-3 rounded hover:bg-purple-600 transition"
                    >
                      Get Started
                    </a>
                  </div>
                )
              }
            />

            {/* Catch-all fallback */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
