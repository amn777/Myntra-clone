import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";
import "./Profile.css";

const menuItems = [
  { icon: "📦", label: "My Orders", sub: "Track, return or buy again" },
  { icon: "❤️", label: "My Wishlist", sub: "Your saved items", path: "/wishlist" },
  { icon: "💳", label: "Saved Cards & UPI", sub: "Manage payment methods" },
  { icon: "📍", label: "Saved Addresses", sub: "Manage delivery addresses" },
  { icon: "🎁", label: "Myntra Insider", sub: "Earn and redeem rewards" },
  { icon: "🔔", label: "Notifications", sub: "Alerts and updates" },
  { icon: "🛡️", label: "Privacy Settings", sub: "Control your data" },
  { icon: "❓", label: "Help & Support", sub: "FAQs and contact support" }
];

const Profile = () => {
  const navigate = useNavigate();
  const { cart, wishlist } = useCart();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="profile-page">
      <div className="page-header">
        <h1>My Profile</h1>
      </div>

      {!isLoggedIn ? (
        <div className="profile-hero">
          <div className="avatar-placeholder">👤</div>
          <div>
            <h2>Hello, Guest</h2>
            <p>Login to access orders, wishlist and exclusive offers.</p>
          </div>
          <button className="login-btn" onClick={() => setIsLoggedIn(true)}>
            Login / Sign Up
          </button>
        </div>
      ) : (
        <div className="user-card">
          <div className="user-avatar">🧑</div>
          <div className="user-info">
            <div className="user-name">Welcome Back</div>
            <div className="user-email">user@example.com</div>
          </div>
          <button className="logout-btn" onClick={() => setIsLoggedIn(false)}>
            Logout
          </button>
        </div>
      )}

      <div className="stats-row">
        <button className="stat-box" onClick={() => navigate("/cart")}>
          <div className="stat-num">{cart.length}</div>
          <div className="stat-label">Bag Items</div>
        </button>
        <button className="stat-box" onClick={() => navigate("/wishlist")}>
          <div className="stat-num">{wishlist.length}</div>
          <div className="stat-label">Wishlist</div>
        </button>
        <button className="stat-box">
          <div className="stat-num">0</div>
          <div className="stat-label">Orders</div>
        </button>
      </div>

      <div className="menu-list">
        {menuItems.map((item) => (
          <button
            key={item.label}
            className="menu-item"
            onClick={() => item.path && navigate(item.path)}
          >
            <span className="menu-icon">{item.icon}</span>
            <span className="menu-text">
              <span className="menu-label">{item.label}</span>
              <span className="menu-sub">{item.sub}</span>
            </span>
            <svg className="menu-arrow" viewBox="0 0 24 24">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        ))}
      </div>

      <div className="app-version">Myntra Clone v1.0 • Built with React</div>
    </div>
  );
};

export default Profile;
