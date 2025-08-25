// src/components/Settings.jsx
import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import { ref, remove } from "firebase/database";

const Settings = () => {
  // Dark mode state with persistence
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("English");

  // Load saved settings on mount
  useEffect(() => {
    const savedMode = localStorage.getItem("darkMode") === "true";
    const savedLang = localStorage.getItem("language") || "English";
    setDarkMode(savedMode);
    setLanguage(savedLang);
  }, []);

  // Save settings to localStorage
  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  // Reset simulated data (emergency alerts)
  const resetData = () => {
    if (window.confirm("Are you sure you want to reset all emergency alerts?")) {
      const alertsRef = ref(db, "emergencyAlerts");
      remove(alertsRef)
        .then(() => alert("All emergency alerts cleared!"))
        .catch((err) => alert("Error clearing alerts: " + err.message));
    }
  };

  return (
    <div className={`p-6 ml-64 min-h-screen ${darkMode ? "bg-gray-900 text-white" : "bg-purple-50 text-black"}`}>
      <h2 className="text-2xl font-bold text-purple-700 mb-6">Settings</h2>

      {/* Dark Mode Toggle */}
      <div className="mb-6">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
            className="w-5 h-5"
          />
          <span className="font-semibold">Enable Dark Mode</span>
        </label>
      </div>

      {/* Language Selection */}
      <div className="mb-6">
        <label className="block font-semibold mb-2">Preferred Language</label>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="p-2 rounded-md border"
        >
          <option>English</option>
          <option>Hindi</option>
          <option>Spanish</option>
          <option>French</option>
        </select>
      </div>

      {/* Reset Data Button */}
      <div className="mb-6">
        <button
          onClick={resetData}
          className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
        >
          Reset Emergency Alerts
        </button>
      </div>
    </div>
  );
};

export default Settings;
