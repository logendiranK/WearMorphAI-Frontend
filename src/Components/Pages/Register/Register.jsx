import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import API, { getApiErrorMessage } from "../../../api/api";

import "./Register.css";

const Register = () => {

  const navigate = useNavigate();

  const [popup, setPopup] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    street: "",
    city: "",
    state: "",
    postal_code: "",
    country: "",
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {

      setPopup({
        message: "Passwords do not match",
        type: "error"
      });

      setTimeout(() => setPopup(null), 3000);

      return;
    }

    try {

      const response = await API.post(
        "/register",
        {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          address: {
            street: formData.street,
            city: formData.city,
            state: formData.state,
            postal_code: formData.postal_code,
            country: formData.country,
          },
        }
      );

      setPopup({
        message:
          response.data.message ||
          "Account created successfully!",
        type: "success"
      });

      setTimeout(() => {

        setPopup(null);

        navigate("/login");

      }, 2000);

    } catch (error) {

      setPopup({
        message: getApiErrorMessage(error, "Registration failed"),
        type: "error"
      });

      setTimeout(() => setPopup(null), 3000);

    }

  };

  return (
    <div className="register-page">

      {popup && (
        <div className={`custom-popup ${popup.type}`}>
          {popup.message}
        </div>
      )}

      <div className="register-card">

        <h1>
          WearMorph<span>AI</span>
        </h1>

        <p className="register-subtitle">
          Create your AI fashion account
        </p>

        <form onSubmit={handleSubmit}>

          <div className="register-grid">

            <div className="input-group-custom">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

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

            <div className="input-group-custom">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Create password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group-custom">
              <label>Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <div className="register-section">
            <h2 className="register-section-title">Delivery address</h2>
            <p className="register-section-hint">
              Used for shipping your fashion orders
            </p>

            <div className="register-grid">
              <div className="input-group-custom register-full-width">
                <label>Street address</label>
                <input
                  type="text"
                  name="street"
                  placeholder="House no., street, area"
                  value={formData.street}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group-custom">
                <label>City</label>
                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group-custom">
                <label>State / Province</label>
                <input
                  type="text"
                  name="state"
                  placeholder="State or province"
                  value={formData.state}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group-custom">
                <label>Postal code</label>
                <input
                  type="text"
                  name="postal_code"
                  placeholder="ZIP / PIN code"
                  value={formData.postal_code}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group-custom">
                <label>Country</label>
                <input
                  type="text"
                  name="country"
                  placeholder="Country"
                  value={formData.country}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="register-btn"
          >
            Create Account
          </button>

        </form>

        <p className="login-redirect">

          Already have an account?

          <Link to="/login">
            <span> Login</span>
          </Link>

        </p>

      </div>

    </div>
  );
};

export default Register;
