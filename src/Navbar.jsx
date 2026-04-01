import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";
import "./Navbar.css";

const primaryLinks = [
  { label: "Home", path: "/" },
  { label: "Women", path: "/search?category=Women" },
  { label: "Men", path: "/search?category=Men" },
  { label: "Beauty", path: "/search?category=Beauty" },
  { label: "Accessories", path: "/search?category=Accessories" }
];

const Navbar = () => {
  const navigate = useNavigate();
  const { cartCount } = useCart();

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="nav-logo">
          myntra
        </Link>
        <div className="nav-links">
          {primaryLinks.map((item) => (
            <NavLink
              key={item.label}
              to={item.path}
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>

      <div className="nav-actions">
        <button className="nav-icon" onClick={() => navigate("/search")} aria-label="Search">
          <svg viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </button>
        <button className="nav-icon" onClick={() => navigate("/wishlist")} aria-label="Wishlist">
          <svg viewBox="0 0 24 24">
            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
          </svg>
        </button>
        <button className="nav-icon cart-badge-wrap" onClick={() => navigate("/cart")} aria-label="Cart">
          <svg viewBox="0 0 24 24">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 01-8 0" />
          </svg>
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
        <button className="nav-icon" onClick={() => navigate("/profile")} aria-label="Profile">
          <svg viewBox="0 0 24 24">
            <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
