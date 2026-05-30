import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API, { getApiErrorMessage } from "../../../api/api";
import { saveUser } from "../../../utils/userStorage";

import "./Login.css";

const Login = () => {

  const navigate = useNavigate();

  const [popup, setPopup] = useState(null);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // Handle Input Change

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  // Handle Login Submit

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await API.post(
        "/login",
        formData
      );

      // Save JWT Token

      localStorage.setItem(
        "token",
        response.data.token
      );

      if (response.data.user) {
        saveUser(response.data.user);
      }

      // Success Popup

      setPopup({
        message: "Login successful! Redirecting...",
        type: "success"
      });

      // Redirect After 2 Seconds

      setTimeout(() => {

        setPopup(null);

        navigate("/profile");

      }, 2000);

    } catch (error) {

      setPopup({
        message: getApiErrorMessage(error, "Login failed"),
        type: "error"
      });

      setTimeout(() => setPopup(null), 3000);

    }

  };

  return (
    <div className="login-page">

      {/* Popup */}

      {popup && (
        <div className={`custom-popup ${popup.type}`}>
          {popup.message}
        </div>
      )}

      {/* Login Card */}

      <div className="login-card">

        <h1>
          WearMorph<span>AI</span>
        </h1>

        <p className="welcome-text">
          Welcome back to your AI fashion world
        </p>

        {/* Form */}

        <form onSubmit={handleSubmit}>

          {/* Email */}

          <div className="input-group-custom">

            <label>Email</label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

          </div>

          {/* Password */}

          <div className="input-group-custom">

            <label>Password</label>

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />

          </div>

          {/* Submit Button */}

          <button
            type="submit"
            className="login-submit-btn"
          >
            Login
          </button>

        </form>

        {/* Register Link */}

        <p className="signup-text">

          Don’t have an account?

          <Link to="/register">
            <span> Sign Up</span>
          </Link>

        </p>

      </div>

    </div>
  );
};

export default Login;