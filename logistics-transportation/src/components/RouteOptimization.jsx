import React, { useEffect, useMemo, useState } from "react";
import { MapContainer, TileLayer, Polyline, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { db } from "../firebase"; // <-- your existing firebase export
import { ref, onValue, push } from "firebase/database";

// ---- helpers: parse tolerant of "1,450 km" or number ----
const parseDistanceKm = (d) => {
  if (d == null) return null;
  if (typeof d === "number") return d;
  const m = String(d).replace(/,/g, "").match(/([\d.]+)/);
  return m ? parseFloat(m[1]) : null;
};
const parseTimeHours = (t) => {
  if (t == null) return null;
  if (typeof t === "number") return t;
  // supports "3 hours", "2.5 hours", "4 hrs", "10h"
  const m = String(t).match(/([\d.]+)/);
  return m ? parseFloat(m[1]) : null;
};

// ---- a small radial-gauge (no libs) ----
const RadialGauge = ({ label, value, max, unit }) => {
  const pct = Math.max(0, Math.min(100, (value / max) * 100 || 0));
  const deg = (pct / 100) * 360;
  return (
    <div className="flex items-center gap-3">
      <div
        className="relative w-24 h-24 rounded-full"
        style={{
          background: `conic-gradient(rgb(147 51 234) ${deg}deg, rgb(229 231 235) ${deg}deg 360deg)`,
        }}
        aria-label={`${label}: ${value}${unit}`}
        role="img"
      >
        <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center shadow-inner">
          <div className="text-center">
            <div className="text-lg font-semibold text-purple-700">
              {value ?? "—"}{unit}
            </div>
            <div className="text-[11px] text-gray-500">{label}</div>
          </div>
        </div>
      </div>
      <div className="text-xs text-gray-500">
        <div className="font-medium text-gray-700">{label}</div>
        <div>
          {value ?? "—"}{unit} / {max}{unit}
        </div>
      </div>
    </div>
  );
};

const RouteOptimization = () => {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [route, setRoute] = useState(null);
  const [routesDb, setRoutesDb] = useState(null);
  const [history, setHistory] = useState([]);

  // ---- your existing local fallback data (kept!) ----
  const dummyRoutes = {
    "city a-city b": {
      coordinates: [
        [12.9716, 77.5946], // Bangalore
        [12.2958, 76.6394], // Mysore
      ],
      distance: "150 km",
      time: "3 hours",
    },
    "city b-city c": {
      coordinates: [
        [12.2958, 76.6394], // Mysore
        [11.0168, 76.9558], // Coimbatore
      ],
      distance: "120 km",
      time: "2.5 hours",
    },
    "hyderabad-vizag": {
      coordinates: [
        [17.385, 78.4867], // Hyderabad
        [17.6868, 83.2185], // Vizag
      ],
      distance: "620 km",
      time: "10 hours",
    },
    "delhi-mumbai": {
      coordinates: [
        [28.6139, 77.209], // Delhi
        [19.076, 72.8777], // Mumbai
      ],
      distance: "1,450 km",
      time: "24 hours",
    },
    "new york-boston": {
      coordinates: [
        [40.7128, -74.006], // New York
        [42.3601, -71.0589], // Boston
      ],
      distance: "340 km",
      time: "4 hours",
    },
    "paris-london": {
      coordinates: [
        [48.8566, 2.3522], // Paris
        [51.5074, -0.1278], // London
      ],
      distance: "450 km",
      time: "6 hours",
    },
    "tokyo-osaka": {
      coordinates: [
        [35.6762, 139.6503], // Tokyo
        [34.6937, 135.5023], // Osaka
      ],
      distance: "500 km",
      time: "4.5 hours",
    },
    "sydney-melbourne": {
      coordinates: [
        [-33.8688, 151.2093], // Sydney
        [-37.8136, 144.9631], // Melbourne
      ],
      distance: "880 km",
      time: "9 hours",
    },
  };

  // ---- subscribe to Firebase routes and history ----
  useEffect(() => {
    const routesRef = ref(db, "routes");
    const unSubRoutes = onValue(routesRef, (snap) => {
      const val = snap.val() || null;
      setRoutesDb(val);
    });

    const histRef = ref(db, "routeHistory");
    const unSubHist = onValue(histRef, (snap) => {
      const v = snap.val() || {};
      const arr = Object.keys(v)
        .map((k) => ({ id: k, ...v[k] }))
        .sort((a, b) => (b.ts || 0) - (a.ts || 0))
        .slice(0, 20);
      setHistory(arr);
    });

    return () => {
      unSubRoutes();
      unSubHist();
    };
  }, []);

  // ---- merge db routes (if present) with local dummy fallback ----
  const allRoutes = useMemo(() => {
    // Expecting DB to store by key: "start-end"
    // { "delhi-mumbai": { coordinates:[[...],[...]], distance: 1450, time: 24 } }
    if (!routesDb) return { ...dummyRoutes };
    // normalize DB: allow number or string; keep as-is otherwise
    const normalized = {};
    Object.entries(routesDb).forEach(([key, val]) => {
      // trust coordinates; coerce numbers to prettier strings for display
      const dNum = parseDistanceKm(val.distance);
      const tNum = parseTimeHours(val.time);
      normalized[key.toLowerCase()] = {
        coordinates: val.coordinates,
        distance: Number.isFinite(dNum) ? `${dNum} km` : val.distance,
        time: Number.isFinite(tNum) ? `${tNum} hours` : val.time,
      };
    });
    // DB should override dummy if same key exists
    return { ...dummyRoutes, ...normalized };
  }, [routesDb]);

  const findRouteByKey = (key) => allRoutes[key.toLowerCase()];

  const handleSubmit = (e) => {
    e.preventDefault();
    const key = `${start.trim().toLowerCase()}-${end.trim().toLowerCase()}`;
    const r = findRouteByKey(key);
    if (r) {
      setRoute(r);
      // log to history
      push(ref(db, "routeHistory"), {
        start: start.trim(),
        end: end.trim(),
        distance: r.distance,
        time: r.time,
        ts: Date.now(),
      });
    } else {
      alert("No route found in simulation data!");
      setRoute(null);
    }
  };

  const handleRouteClick = (key) => {
    const [s, e] = key.split("-");
    const r = findRouteByKey(key);
    setStart(s);
    setEnd(e);
    if (r) {
      setRoute(r);
      // log to history
      push(ref(db, "routeHistory"), {
        start: s,
        end: e,
        distance: r.distance,
        time: r.time,
        ts: Date.now(),
      });
    } else {
      setRoute(null);
    }
  };

  // ---- gauge caps (for scale). Feel free to tune. ----
  // These define the "full circle" max for an intuitive gauge.
  const MAX_KM = 2000; // 2000 km == 100%
  const MAX_HR = 30;   // 30 hours == 100%

  // selected numeric values:
  const distKm = parseDistanceKm(route?.distance);
  const timeHr = parseTimeHours(route?.time);

  return (
    <>
      <h1 className="text-2xl font-bold mb-4 text-purple-700">
        Route Optimization (Simulated)
      </h1>

      {/* Search form */}
      <form className="mb-6 flex gap-2" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Start Location"
          className="border rounded-lg p-2 flex-1 focus:ring-2 ring-purple-400 outline-none"
          value={start}
          onChange={(e) => setStart(e.target.value)}
        />
        <input
          type="text"
          placeholder="End Location"
          className="border rounded-lg p-2 flex-1 focus:ring-2 ring-purple-400 outline-none"
          value={end}
          onChange={(e) => setEnd(e.target.value)}
        />
        <button
          type="submit"
          className="bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white px-4 rounded-lg transition"
        >
          Find Route
        </button>
      </form>

      {/* Interactive route “chips” (not cards everywhere) */}
      <div className="mb-6">
        <h2 className="font-semibold text-purple-700 mb-3">Try These Routes:</h2>
        <div className="flex flex-wrap gap-2">
          {Object.keys(allRoutes).map((key) => {
            const [s, e] = key.split("-");
            return (
              <button
                key={key}
                onClick={() => handleRouteClick(key)}
                className="px-3 py-1.5 rounded-full border border-purple-300 text-purple-700 bg-purple-50 hover:bg-purple-100 hover:border-purple-400 transition text-sm"
              >
                <span className="capitalize">{s}</span>
                <span className="mx-1 text-gray-400">→</span>
                <span className="capitalize">{e}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Map */}
      {route && (
        <div className="flex flex-col gap-4">
          <MapContainer
            center={route.coordinates[0]}
            zoom={5}
            scrollWheelZoom={true}
            style={{ height: "420px", width: "100%", borderRadius: "14px" }}
            className="shadow-sm"
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />
            <Polyline positions={route.coordinates} pathOptions={{ color: "#7e22ce", weight: 5 }} />
            <Marker position={route.coordinates[0]}>
              <Popup>Start: {start}</Popup>
            </Marker>
            <Marker position={route.coordinates[1]}>
              <Popup>End: {end}</Popup>
            </Marker>
          </MapContainer>

          {/* Interactive “Stats Dock” (unique, not just a div) */}
          <div className="relative">
            <div className="grid md:grid-cols-[1fr_auto_1fr] gap-4 items-center bg-white/70 backdrop-blur border rounded-2xl p-4 shadow">
              {/* Start/End pills */}
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                <span className="px-3 py-1 rounded-full border bg-purple-50 border-purple-200 text-purple-700 font-medium">
                  Start: <span className="capitalize font-semibold">{start || "—"}</span>
                </span>
                <span className="px-3 py-1 rounded-full border bg-indigo-50 border-indigo-200 text-indigo-700 font-medium">
                  End: <span className="capitalize font-semibold">{end || "—"}</span>
                </span>
              </div>

              {/* Center divider (thin) */}
              <div className="hidden md:block h-10 w-px bg-gray-200 mx-auto" />

              {/* Gauges */}
              <div className="flex gap-6 justify-center md:justify-end">
                <RadialGauge
                  label="Distance"
                  value={distKm ?? null}
                  max={MAX_KM}
                  unit=" km"
                />
                <RadialGauge
                  label="Est. Time"
                  value={timeHr ?? null}
                  max={MAX_HR}
                  unit=" h"
                />
              </div>
            </div>

            {/* History ticker under the dock */}
            {history.length > 0 && (
              <div className="mt-3 overflow-hidden border rounded-xl bg-gray-50">
                <div className="whitespace-nowrap animate-[ticker_20s_linear_infinite] text-sm py-2">
                  {history.map((h, idx) => (
                    <span
                      key={h.id}
                      className="mx-3 inline-flex items-center gap-2 text-gray-700"
                    >
                      <span className="px-2 py-0.5 rounded-full bg-white border">
                        <span className="capitalize">{h.start}</span>
                        <span className="mx-1 text-gray-400">→</span>
                        <span className="capitalize">{h.end}</span>
                      </span>
                      <span className="text-gray-400">•</span>
                      <span className="text-gray-600">{h.distance}</span>
                      <span className="text-gray-400">•</span>
                      <span className="text-gray-600">{h.time}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* minimal keyframes for ticker */}
      <style>
        {`
          @keyframes ticker {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}
      </style>
    </>
  );
};

export default RouteOptimization;
