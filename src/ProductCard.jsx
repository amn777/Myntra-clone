import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";
import "./ProductCard.css";

const formatPrice = (value) => `₹${value.toLocaleString("en-IN")}`;

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { toggleWishlist, isWishlisted } = useCart();
  const wishlisted = isWishlisted(product.id);

  const handleWishlist = (event) => {
    event.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <article className="product-card fade-in" onClick={() => navigate(`/product/${product.id}`)}>
      <div className="product-img" style={{ background: product.bg }}>
        <span className="product-emoji">{product.emoji}</span>
        <span className="discount-badge">{product.off}% OFF</span>
        <button
          className={`wishlist-btn ${wishlisted ? "liked" : ""}`}
          onClick={handleWishlist}
          aria-label="Toggle wishlist"
        >
          <svg viewBox="0 0 24 24">
            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
          </svg>
        </button>
      </div>

      <div className="product-info">
        <div className="brand-name">{product.brand}</div>
        <div className="product-desc">{product.desc}</div>
        <div className="price-row">
          <span className="price-current">{formatPrice(product.price)}</span>
          <span className="price-old">{formatPrice(product.old)}</span>
        </div>
        <div className="price-off">{product.off}% off</div>
        <div className="rating-row">
          <span className={`rating-pill ${product.rating >= 4.3 ? "good" : ""}`}>
            ★ {product.rating}
          </span>
          <span className="rating-count">{product.count} ratings</span>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
