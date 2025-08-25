import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { getDatabase, ref, get } from "firebase/database";
import "../App.css";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const userCredential = await login(form.email, form.password);
      const user = userCredential.user;

      // Fetch role from DB
      const db = getDatabase();
      const snapshot = await get(ref(db, "users/" + user.uid));
      if (snapshot.exists()) {
        const role = snapshot.val().role;

        // Redirect by role
        if (role === "manager") navigate("/manager-dashboard");
        else if (role === "driver") navigate("/driver-dashboard");
        else navigate("/admin-dashboard");
      } else {
        navigate("/dashboard"); // fallback
      }
    } catch (err) {
      setError(err.message || "Failed to login.");
      console.error("Login error:", err);
    }
    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-purple-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-purple-700 mb-6 text-center">
          Login
        </h2>

        {error && (
          <p className="text-red-500 bg-red-100 p-2 rounded mb-4 text-center">
            {error}
          </p>
        )}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="border border-purple-300 p-3 w-full mb-3 rounded focus:ring-2 focus:ring-purple-400"
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="border border-purple-300 p-3 w-full mb-6 rounded focus:ring-2 focus:ring-purple-400"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 rounded text-white font-semibold ${
            loading
              ? "bg-purple-300 cursor-not-allowed"
              : "bg-purple-500 hover:bg-purple-600"
          } transition-colors duration-200`}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        {/* Link to Register */}
        <p className="mt-4 text-center text-gray-600">
          Don’t have an account?{" "}
          <Link to="/register" className="text-purple-600 hover:underline">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
