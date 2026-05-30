import React from "react";
import { Link } from "react-router-dom";
import { BsBag, BsPersonCircle } from "react-icons/bs";
import "./Navbar.css";

const Navbar = () => {

  // Example login check
  // Later you can replace this with real auth
  const isLoggedIn = localStorage.getItem("token");

  return (
    <nav className="custom-navbar">
      <div className="nav-container">

        {/* Logo */}
        <div className="logo">
          <Link to="/">
            WearMorph<span>AI</span>
          </Link>
        </div>

        {/* Center Links */}
        <ul className="nav-links">
          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/shop">Shop</Link>
          </li>

          <li>
            <Link to="/morph-room">Morph Room</Link>
          </li>

          <li>
            <Link to="/about">About</Link>
          </li>
        </ul>

        {/* Right Side */}
        <div className="nav-right">

          {/* Cart */}
          <Link to="/cart" className="cart-icon">
            <BsBag />
          </Link>

          {/* Login or Profile */}
          {isLoggedIn ? (
            <Link to="/profile" className="profile-icon">
              <BsPersonCircle />
            </Link>
          ) : (
            <Link to="/login" className="login-btn">
              Login
            </Link>
          )}

        </div>
      </div>
    </nav>
  );
};

export default Navbar;