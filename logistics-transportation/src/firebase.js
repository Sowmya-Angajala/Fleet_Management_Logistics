import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBnQ1eAqY5QXlzUEvjmVutbmlIt5qQTJdM",
  authDomain: "fleetmanagerproauth.firebaseapp.com",
  databaseURL: "https://fleetmanagerproauth-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "fleetmanagerproauth",
  storageBucket: "fleetmanagerproauth.firebasestorage.app",
  messagingSenderId: "137548809795",
  appId: "1:137548809795:web:2a7442c1a8fc62e1d876f6",
  measurementId: "G-1YZBY552RZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = getAuth(app);
export { app }; 
