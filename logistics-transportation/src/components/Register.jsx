import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { getDatabase, ref, set } from "firebase/database";
import { useNavigate, Link } from "react-router-dom";
import "../App.css";

const Register = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "driver", // default role
  });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const userCredential = await signup(form.email, form.password);
      const user = userCredential.user;

      // Save user with role
      const db = getDatabase();
      await set(ref(db, "users/" + user.uid), {
        email: form.email,
        role: form.role,
      });

      navigate("/login");
    } catch (err) {
      setError(err.message);
      console.error("Registration error:", err.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-purple-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-purple-700 mb-6 text-center">
          Register
        </h2>

        {error && <p className="text-red-500 mb-3">{error}</p>}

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
          className="border border-purple-300 p-3 w-full mb-3 rounded focus:ring-2 focus:ring-purple-400"
          required
        />

        {/* Role Dropdown */}
        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          className="border border-purple-300 p-3 w-full mb-6 rounded focus:ring-2 focus:ring-purple-400"
        >
          
          <option value="manager">Manager</option>
          <option value="driver">Driver</option>
        </select>

        <button
          type="submit"
          className="w-full py-3 rounded text-white font-semibold bg-purple-500 hover:bg-purple-600 transition-colors duration-200"
        >
          Register
        </button>

        {/* Link to Login */}
        <p className="mt-4 text-center text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-purple-600 hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
