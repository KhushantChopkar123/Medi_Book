
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("patient");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "https://medi-book-x63y.onrender.com/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ email, password })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      // Verify selected role
      if (data.user.role !== role) {
        throw new Error(
          `This account is not registered as ${role}. Please select the correct role.`
        );
      }

      // Save login details
      localStorage.setItem("token", data.token);
      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      // Redirect according to role
      if (data.user.role === "admin") {
        navigate("/admin/dashboard");
      } else if (data.user.role === "doctor") {
        navigate("/doctor/dashboard");
      } else {
        navigate("/patient/dashboard");
      }

    } catch (error) {
      setError(error.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">

        <h2>Welcome Back</h2>

        <p className="login-subtitle">
          Login to your MediBook account
        </p>

        {/* Role Selection */}
        <div className="role-selection">

          <button
            type="button"
            className={`role-button ${
              role === "patient" ? "active" : ""
            }`}
            onClick={() => {
              setRole("patient");
              setError("");
            }}
          >
            🧑 Patient
          </button>

          <button
            type="button"
            className={`role-button ${
              role === "doctor" ? "active" : ""
            }`}
            onClick={() => {
              setRole("doctor");
              setError("");
            }}
          >
            🩺 Doctor
          </button>

          <button
            type="button"
            className={`role-button ${
              role === "admin" ? "active" : ""
            }`}
            onClick={() => {
              setRole("admin");
              setError("");
            }}
          >
            🛡️ Admin
          </button>

        </div>

        <p className="selected-role">
          Login as {role.charAt(0).toUpperCase() + role.slice(1)}
        </p>

        <form className="login-form" onSubmit={handleSubmit}>

          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className="form-error">{error}</p>}

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading ? "Logging in..." : `Login as ${role}`}
          </button>

        </form>

        {role === "patient" ? (
          <p className="login-register">
            Don't have an account?{" "}
            <Link to="/register">Register</Link>
          </p>
        ) : (
          <p className="login-register">
            {role === "doctor"
              ? "Doctor accounts are created by Admin."
              : "Admin login is restricted."}
          </p>
        )}

      </div>
    </div>
  );
}

export default Login;

