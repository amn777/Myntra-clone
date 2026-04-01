import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";
import { useToast } from "./Toast";
import "./Wishlist.css";

const formatPrice = (value) => `₹${value.toLocaleString("en-IN")}`;

const Wishlist = () => {
  const navigate = useNavigate();
  const { wishlist, toggleWishlist, addToCart } = useCart();
  const { showToast } = useToast();

  const handleMoveToCart = (product) => {
    addToCart(product);
    showToast("Moved to bag");
  };

  const handleRemove = (product) => {
    toggleWishlist(product);
    showToast("Removed from wishlist");
  };

  if (wishlist.length === 0) {
    return (
      <div className="wishlist-page">
        <div className="page-header">
          <h1>My Wishlist</h1>
        </div>
        <div className="empty-wish">
          <div className="empty-emoji">🤍</div>
          <h3>Your wishlist is empty</h3>
          <p>Save the items you love and come back anytime.</p>
          <button className="shop-btn" onClick={() => navigate("/")}>
            Explore Now
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="page-header">
        <h1>
          My Wishlist <span className="item-count">{wishlist.length} items</span>
        </h1>
      </div>

      <div className="wishlist-grid">
        {wishlist.map((item) => (
          <div key={item.id} className="wish-card fade-in">
            <div
              className="wish-img"
              style={{ background: item.bg }}
              onClick={() => navigate(`/product/${item.id}`)}
            >
              <span className="wish-emoji">{item.emoji}</span>
              <button className="remove-wish-btn" onClick={() => handleRemove(item)}>
                ×
              </button>
              <span className="wish-discount">{item.off}% OFF</span>
            </div>

            <div className="wish-info">
              <div className="wish-brand">{item.brand}</div>
              <div className="wish-desc">{item.desc}</div>
              <div className="wish-price-row">
                <span className="wish-price">{formatPrice(item.price)}</span>
                <span className="wish-old">{formatPrice(item.old)}</span>
              </div>
              <button className="move-to-bag-btn" onClick={() => handleMoveToCart(item)}>
                <svg viewBox="0 0 24 24">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 01-8 0" />
                </svg>
                Move to Bag
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
