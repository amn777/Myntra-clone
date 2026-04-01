import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";
import { useToast } from "./Toast";
import { products } from "./data/products";
import "./ProductDetail.css";

const formatPrice = (value) => `₹${value.toLocaleString("en-IN")}`;

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const { showToast } = useToast();
  const product = products.find((item) => item.id === Number.parseInt(id, 10));
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);

  if (!product) {
    return <div className="not-found">Product not found.</div>;
  }

  const wishlisted = isWishlisted(product.id);
  const savings = product.old - product.price;

  const handleAddToCart = () => {
    if (product.sizes.length > 1 && !selectedSize) {
      showToast("Please select a size first");
      return;
    }

    addToCart(product);
    showToast("Added to bag");
  };

  const handleWishlist = () => {
    toggleWishlist(product);
    showToast(wishlisted ? "Removed from wishlist" : "Added to wishlist");
  };

  return (
    <div className="product-detail">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <svg viewBox="0 0 24 24">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      <div className="product-detail-layout">
        <div className="detail-img" style={{ background: product.bg }}>
          <span className="detail-emoji">{product.emoji}</span>
          <span className="discount-badge-lg">{product.off}% OFF</span>
          <button
            className={`detail-wishlist ${wishlisted ? "liked" : ""}`}
            onClick={handleWishlist}
          >
            <svg viewBox="0 0 24 24">
              <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
            </svg>
          </button>
        </div>

        <div className="detail-info">
          <div className="detail-header">
            <div>
              <div className="detail-brand">{product.brand}</div>
              <div className="detail-desc">{product.desc}</div>
            </div>
            <div className={`detail-rating ${product.rating >= 4.3 ? "good" : ""}`}>
              ★ {product.rating}
            </div>
          </div>
          <div className="detail-rating-sub">{product.count} ratings & reviews</div>

          <div className="detail-price-row">
            <span className="detail-price">{formatPrice(product.price)}</span>
            <span className="detail-old">{formatPrice(product.old)}</span>
            <span className="detail-off">{product.off}% off</span>
          </div>
          <div className="savings-text">You save {formatPrice(savings)} on this deal.</div>

          {product.colors && (
            <div className="selector-section">
              <div className="selector-label">
                Color: <strong>{selectedColor || "Select"}</strong>
              </div>
              <div className="color-options">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    className={`color-btn ${selectedColor === color ? "selected" : ""}`}
                    onClick={() => setSelectedColor(color)}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.sizes.length > 1 && (
            <div className="selector-section">
              <div className="selector-label">
                Size: <strong>{selectedSize || "Select"}</strong>
              </div>
              <div className="size-options">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    className={`size-btn ${selectedSize === size ? "selected" : ""}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="delivery-info">
            <svg viewBox="0 0 24 24">
              <rect x="1" y="3" width="15" height="13" />
              <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
              <circle cx="5.5" cy="18.5" r="2.5" />
              <circle cx="18.5" cy="18.5" r="2.5" />
            </svg>
            <span>Free delivery on orders above ₹999</span>
          </div>

          <div className="delivery-info">
            <svg viewBox="0 0 24 24">
              <polyline points="1 4 1 10 7 10" />
              <path d="M3.51 15a9 9 0 1 0 .49-3.51" />
            </svg>
            <span>Easy 30-day returns and exchange</span>
          </div>

          <div className="cta-row">
            <button className="wish-cta" onClick={handleWishlist}>
              <svg viewBox="0 0 24 24">
                <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
              </svg>
              {wishlisted ? "Wishlisted" : "Wishlist"}
            </button>
            <button className="add-cta" onClick={handleAddToCart}>
              <svg viewBox="0 0 24 24">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              Add to Bag
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
