// src/contexts/AuthContext.jsx
import React, { useContext, createContext, useState, useEffect } from "react";
import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";
import { auth, db } from "../firebase";
import { ref, onValue } from "firebase/database";

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [role, setRole] = useState(null); // Added role

  function signup(email, password) {
    return createUserWithEmailAndPassword(auth, email, password);
  }

  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  function logout() {
    return signOut(auth);
  }

  // Listen for auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);

      if (user) {
        // Fetch role from Firebase Realtime Database
        const roleRef = ref(db, "users/" + user.uid + "/role");
        onValue(roleRef, (snapshot) => {
          setRole(snapshot.val() || "driver"); // default to driver if no role
        });
      } else {
        setRole(null);
      }
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    role, // expose role in context
    signup,
    login,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
