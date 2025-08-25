// src/seedData.js

// ✅ Import firebase from the correct path
import { db } from "./firebase"; // firebase.js is in the same folder
import { ref, set } from "firebase/database";

// Sample vehicle data
const vehicles = [
  { id: "V001", make: "Toyota", model: "Corolla", licensePlate: "KA01AB1234", mileage: 12000, status: "Available", location: { lat: 12.9716, lng: 77.5946 } },
  { id: "V002", make: "Hyundai", model: "Creta", licensePlate: "KA02CD5678", mileage: 15000, status: "In Service", location: { lat: 12.2958, lng: 76.6394 } },
  { id: "V003", make: "Mahindra", model: "XUV700", licensePlate: "KA03EF9101", mileage: 8000, status: "Available", location: { lat: 11.0168, lng: 76.9558 } },
  { id: "V004", make: "Tata", model: "Harrier", licensePlate: "KA04GH2345", mileage: 5000, status: "In Use", location: { lat: 13.0827, lng: 80.2707 } },
  { id: "V005", make: "Honda", model: "City", licensePlate: "KA05IJ6789", mileage: 20000, status: "Available", location: { lat: 12.9141, lng: 74.8560 } },
  { id: "V006", make: "Ford", model: "EcoSport", licensePlate: "KA06KL1234", mileage: 10000, status: "Maintenance", location: { lat: 11.2588, lng: 75.7804 } },
  { id: "V007", make: "Suzuki", model: "Vitara Brezza", licensePlate: "KA07MN5678", mileage: 18000, status: "Available", location: { lat: 10.8505, lng: 76.2711 } },
  { id: "V008", make: "Kia", model: "Seltos", licensePlate: "KA08OP9101", mileage: 12000, status: "In Use", location: { lat: 12.9716, lng: 77.6412 } },
  { id: "V009", make: "MG", model: "Hector", licensePlate: "KA09QR2345", mileage: 7000, status: "Available", location: { lat: 11.6643, lng: 78.1460 } },
  { id: "V010", make: "Renault", model: "Kiger", licensePlate: "KA10ST6789", mileage: 3000, status: "Maintenance", location: { lat: 12.9716, lng: 77.6412 } },
];

// Seed function
const seedVehicles = async () => {
  try {
    for (const vehicle of vehicles) {
      await set(ref(db, "vehicles/" + vehicle.id), vehicle);
    }
    console.log("✅ Vehicle data seeded successfully!");
  } catch (error) {
    console.error("❌ Error seeding data:", error);
  }
};

// Run seeding
seedVehicles();
