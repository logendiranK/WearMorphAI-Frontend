import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  BsBag,
  BsHeart,
  BsStars,
  BsBoxArrowRight,
  BsEnvelope,
  BsPerson,
  BsShieldCheck,
  BsMagic,
  BsShop,
  BsArrowRight,
  BsPatchCheck,
  BsGeoAlt,
  BsPencil,
} from "react-icons/bs";

import API, { getApiErrorMessage } from "../../api/api";
import { clearUser, getUser, saveUser } from "../../utils/userStorage";
import { emptyAddress, formatAddress } from "../../utils/formatAddress";

import "./Profile.css";

function getInitials(name) {
  if (!name?.trim()) {
    return "?";
  }

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

const quickActions = [
  {
    to: "/morph-room",
    icon: <BsMagic />,
    title: "Morph Room",
    description: "Transform outfits with AI in real time",
    accent: "profile-action-card--purple",
  },
  {
    to: "/shop",
    icon: <BsShop />,
    title: "Shop",
    description: "Browse curated fashion collections",
    accent: "profile-action-card--blue",
  },
  {
    to: "/",
    icon: <BsStars />,
    title: "Discover",
    description: "Explore trends on the home page",
    accent: "profile-action-card--violet",
  },
];

const Profile = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => getUser());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingAddress, setEditingAddress] = useState(false);
  const [addressForm, setAddressForm] = useState(emptyAddress);
  const [savingAddress, setSavingAddress] = useState(false);
  const [addressMessage, setAddressMessage] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    const fetchProfile = async () => {
      try {
        const response = await API.get("/me");

        setUser(response.data);
        saveUser(response.data);
        const loadedAddress = response.data.address || emptyAddress;
        setAddressForm(loadedAddress);
        setEditingAddress(
          !loadedAddress.street?.trim() && !loadedAddress.city?.trim()
        );
        setError(null);
      } catch (err) {
        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          clearUser();
          navigate("/login");
          return;
        }

        setError(getApiErrorMessage(err, "Could not load profile"));
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    clearUser();
    navigate("/login");
  };

  const handleAddressChange = (e) => {
    setAddressForm({
      ...addressForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleSaveAddress = async (e) => {
    e.preventDefault();
    setSavingAddress(true);
    setAddressMessage(null);

    try {
      const response = await API.put("/me", addressForm);

      setUser(response.data);
      saveUser(response.data);
      setAddressForm(response.data.address || emptyAddress);
      setEditingAddress(false);
      setAddressMessage({ type: "success", text: "Address saved successfully" });
    } catch (err) {
      setAddressMessage({
        type: "error",
        text: getApiErrorMessage(err, "Could not save address"),
      });
    } finally {
      setSavingAddress(false);
      setTimeout(() => setAddressMessage(null), 4000);
    }
  };

  const hasAddress = Boolean(
    user?.address?.street?.trim() ||
    user?.address?.city?.trim()
  );

  if (loading) {
    return (
      <div className="profile-page">
        <div className="profile-container">
          <div className="profile-skeleton profile-skeleton--hero" />
          <div className="profile-skeleton-row">
            <div className="profile-skeleton profile-skeleton--stat" />
            <div className="profile-skeleton profile-skeleton--stat" />
            <div className="profile-skeleton profile-skeleton--stat" />
          </div>
          <div className="profile-skeleton profile-skeleton--card" />
        </div>
      </div>
    );
  }

  const displayName = user?.name || "Fashion Explorer";
  const displayEmail = user?.email || "—";
  const displayAddress = formatAddress(user?.address);

  return (
    <div className="profile-page">
      <div className="profile-glow profile-glow--left" aria-hidden="true" />
      <div className="profile-glow profile-glow--right" aria-hidden="true" />

      <div className="profile-container">
        <header className="profile-hero">
          <div className="profile-hero-banner" aria-hidden="true" />

          <div className="profile-hero-body">
            <div className="profile-hero-main">
              <div className="profile-avatar" aria-hidden="true">
                <span>{getInitials(displayName)}</span>
              </div>

              <div className="profile-hero-text">
                <span className="profile-badge">
                  <BsPatchCheck /> Member
                </span>
                <h1>{displayName}</h1>
                <p className="profile-email">
                  <BsEnvelope />
                  {displayEmail}
                </p>
                <p className="profile-tagline">
                  Virtual Fashion Explorer · WearMorphAI
                </p>
              </div>
            </div>

            <div className="profile-hero-actions">
              <Link to="/morph-room" className="profile-btn profile-btn--primary">
                <BsMagic />
                Open Morph Room
              </Link>
              <button
                type="button"
                className="profile-btn profile-btn--ghost"
                onClick={handleLogout}
              >
                <BsBoxArrowRight />
                Logout
              </button>
            </div>
          </div>
        </header>

        <div className="profile-stats">
          <div className="profile-stat">
            <span className="profile-stat-value">0</span>
            <span className="profile-stat-label">Orders</span>
          </div>
          <div className="profile-stat">
            <span className="profile-stat-value">0</span>
            <span className="profile-stat-label">Saved looks</span>
          </div>
          <div className="profile-stat">
            <span className="profile-stat-value">0</span>
            <span className="profile-stat-label">Morph sessions</span>
          </div>
        </div>

        {error && (
          <div className="profile-alert" role="alert">
            {error}
          </div>
        )}

        <div className="profile-layout">
          <div className="profile-main-column">
          <section className="profile-panel">
            <div className="profile-panel-header">
              <h2>Account details</h2>
              <p>Information from your registration</p>
            </div>

            <div className="profile-details-list">
              <div className="profile-detail-row">
                <div className="profile-detail-icon">
                  <BsPerson />
                </div>
                <div>
                  <span className="profile-detail-label">Full name</span>
                  <p className="profile-detail-value">{displayName}</p>
                </div>
              </div>

              <div className="profile-detail-row">
                <div className="profile-detail-icon">
                  <BsEnvelope />
                </div>
                <div>
                  <span className="profile-detail-label">Email address</span>
                  <p className="profile-detail-value">{displayEmail}</p>
                </div>
              </div>

              <div className="profile-detail-row">
                <div className="profile-detail-icon profile-detail-icon--success">
                  <BsShieldCheck />
                </div>
                <div>
                  <span className="profile-detail-label">Account status</span>
                  <p className="profile-detail-value profile-detail-value--active">
                    Active & verified
                  </p>
                </div>
              </div>

              <div className="profile-detail-row">
                <div className="profile-detail-icon">
                  <BsGeoAlt />
                </div>
                <div>
                  <span className="profile-detail-label">Delivery address</span>
                  <p className="profile-detail-value profile-detail-value--address">
                    {displayAddress}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="profile-panel profile-panel--address">
            <div className="profile-panel-header profile-panel-header--row">
              <div>
                <h2>Shipping address</h2>
                <p>
                  {hasAddress
                    ? "Update where we deliver your orders"
                    : "Add your delivery address for checkout"}
                </p>
              </div>
              {!editingAddress && (
                <button
                  type="button"
                  className="profile-edit-address-btn"
                  onClick={() => setEditingAddress(true)}
                >
                  <BsPencil />
                  {hasAddress ? "Edit" : "Add address"}
                </button>
              )}
            </div>

            {addressMessage && (
              <div
                className={`profile-address-message profile-address-message--${addressMessage.type}`}
                role="status"
              >
                {addressMessage.text}
              </div>
            )}

            {editingAddress ? (
              <form className="profile-address-form" onSubmit={handleSaveAddress}>
                <div className="profile-address-form-grid">
                  <label className="profile-address-field profile-address-field--full">
                    <span>Street address</span>
                    <input
                      type="text"
                      name="street"
                      value={addressForm.street}
                      onChange={handleAddressChange}
                      placeholder="House no., street, area"
                      required
                    />
                  </label>
                  <label className="profile-address-field">
                    <span>City</span>
                    <input
                      type="text"
                      name="city"
                      value={addressForm.city}
                      onChange={handleAddressChange}
                      required
                    />
                  </label>
                  <label className="profile-address-field">
                    <span>State / Province</span>
                    <input
                      type="text"
                      name="state"
                      value={addressForm.state}
                      onChange={handleAddressChange}
                      required
                    />
                  </label>
                  <label className="profile-address-field">
                    <span>Postal code</span>
                    <input
                      type="text"
                      name="postal_code"
                      value={addressForm.postal_code}
                      onChange={handleAddressChange}
                      required
                    />
                  </label>
                  <label className="profile-address-field">
                    <span>Country</span>
                    <input
                      type="text"
                      name="country"
                      value={addressForm.country}
                      onChange={handleAddressChange}
                      required
                    />
                  </label>
                </div>
                <div className="profile-address-form-actions">
                  <button
                    type="button"
                    className="profile-btn profile-btn--ghost"
                    onClick={() => {
                      setEditingAddress(false);
                      setAddressForm(user?.address || emptyAddress);
                    }}
                    disabled={savingAddress}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="profile-btn profile-btn--primary"
                    disabled={savingAddress}
                  >
                    {savingAddress ? "Saving..." : "Save address"}
                  </button>
                </div>
              </form>
            ) : (
              <div className="profile-address-display">
                <BsGeoAlt />
                <p>{displayAddress}</p>
              </div>
            )}
          </section>
          </div>

          <aside className="profile-sidebar">
            <div className="profile-sidebar-card">
              <h3>Your wardrobe hub</h3>
              <p>
                Manage orders, wishlists, and AI morph sessions from one place.
                More features are on the way.
              </p>
              <ul className="profile-sidebar-links">
                <li>
                  <BsBag />
                  <span>Order history</span>
                  <em>Soon</em>
                </li>
                <li>
                  <BsHeart />
                  <span>Wishlist</span>
                  <em>Soon</em>
                </li>
                <li>
                  <BsStars />
                  <span>Morph gallery</span>
                  <em>Soon</em>
                </li>
              </ul>
            </div>
          </aside>
        </div>

        <section className="profile-actions-section">
          <div className="profile-panel-header">
            <h2>Quick actions</h2>
            <p>Jump into the experiences you signed up for</p>
          </div>

          <div className="profile-actions-grid">
            {quickActions.map((action) => (
              <Link
                key={action.to}
                to={action.to}
                className={`profile-action-card ${action.accent}`}
              >
                <div className="profile-action-icon">{action.icon}</div>
                <div>
                  <h3>{action.title}</h3>
                  <p>{action.description}</p>
                </div>
                <BsArrowRight className="profile-action-arrow" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Profile;
