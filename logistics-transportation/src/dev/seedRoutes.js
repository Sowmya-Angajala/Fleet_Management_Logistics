// src/dev/seedRoutes.js
import { ref, set } from "firebase/database";
import { db } from "../firebase";

/**
 * Cities use slug ids; include aliases to catch typos/variants.
 * Edges simulate a main corridor with a sample path.
 */
export async function seedRoutes() {
  const citiesRef = ref(db, "routes/cities");
  const edgesRef  = ref(db, "routes/edges");

  const cities = {
    hyderabad: {
      name: "Hyderabad",
      lat: 17.3850,
      lng: 78.4867,
      aliases: ["hyd", "hyderbad", "hyderabad"]
    },
    bengaluru: {
      name: "Bengaluru",
      lat: 12.9716,
      lng: 77.5946,
      aliases: ["bangalore", "blr", "banglore", "bengaluru"]
    },
    kurnool: {
      name: "Kurnool",
      lat: 15.8281,
      lng: 78.0373,
      aliases: ["kurnool"]
    },
    anantapur: {
      name: "Anantapur",
      lat: 14.6819,
      lng: 77.6006,
      aliases: ["ananthapur", "anantapur"]
    }
  };

  const edges = {
    // direct Hyderabad ↔ Bengaluru corridor (simulated)
    hyderabad_bengaluru: {
      from: "hyderabad",
      to: "bengaluru",
      distance_km: 575,     // approx by road
      time_min: 420,        // ~7h at 80–90 km/h avg incl. breaks
      path: ["Hyderabad", "Kurnool", "Anantapur", "Bengaluru"]
    },
    hyderabad_kurnool: {
      from: "hyderabad",
      to: "kurnool",
      distance_km: 210,
      time_min: 180,
      path: ["Hyderabad", "Kurnool"]
    },
    kurnool_anantapur: {
      from: "kurnool",
      to: "anantapur",
      distance_km: 150,
      time_min: 120,
      path: ["Kurnool", "Anantapur"]
    },
    anantapur_bengaluru: {
      from: "anantapur",
      to: "bengaluru",
      distance_km: 210,
      time_min: 150,
      path: ["Anantapur", "Bengaluru"]
    }
  };

  await set(citiesRef, cities);
  await set(edgesRef, edges);
  console.log("Seeded cities and edges.");
}
