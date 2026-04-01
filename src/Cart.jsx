import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";
import { useToast } from "./Toast";
import "./Cart.css";

const formatPrice = (value) => `₹${value.toLocaleString("en-IN")}`;

const Cart = () => {
  const navigate = useNavigate();
  const { cart, updateQty, removeFromCart, cartTotal, clearCart } = useCart();
  const { showToast } = useToast();

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="page-header">
          <h1>My Bag</h1>
        </div>
        <div className="empty-cart">
          <div className="empty-emoji">🛍️</div>
          <h3>Your bag is empty</h3>
          <p>Add a few trending styles to get started.</p>
          <button className="shop-btn" onClick={() => navigate("/")}>
            Shop Now
          </button>
        </div>
      </div>
    );
  }

  const deliveryCharge = cartTotal >= 999 ? 0 : 99;
  const totalSavings = cart.reduce(
    (sum, item) => sum + (item.old - item.price) * item.qty,
    0
  );
  const totalPayable = cartTotal + deliveryCharge;

  const handleCheckout = () => {
    clearCart();
    showToast("Order placed successfully");
    navigate("/");
  };

  return (
    <div className="cart-page">
      <div className="page-header">
        <h1>
          My Bag <span className="item-count">{cart.length} items</span>
        </h1>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <div
                className="cart-img"
                style={{ background: item.bg }}
                onClick={() => navigate(`/product/${item.id}`)}
              >
                <span>{item.emoji}</span>
              </div>

              <div className="cart-info">
                <div className="cart-brand">{item.brand}</div>
                <div className="cart-desc">{item.desc}</div>
                <div className="cart-price">{formatPrice(item.price)}</div>
                <div className="cart-controls">
                  <div className="qty-ctrl">
                    <button onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                  </div>
                  <button
                    className="remove-btn"
                    onClick={() => {
                      removeFromCart(item.id);
                      showToast("Removed from bag");
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside className="price-summary">
          <h3 className="summary-title">Price Details</h3>
          <div className="summary-row">
            <span>Price ({cart.length} items)</span>
            <span>{formatPrice(cartTotal)}</span>
          </div>
          <div className="summary-row">
            <span>Discount</span>
            <span className="discount-text">− {formatPrice(totalSavings)}</span>
          </div>
          <div className="summary-row">
            <span>Delivery Charges</span>
            <span className={deliveryCharge === 0 ? "free-text" : ""}>
              {deliveryCharge === 0 ? "FREE" : formatPrice(deliveryCharge)}
            </span>
          </div>
          <div className="summary-divider" />
          <div className="summary-row total-row">
            <span>Total Amount</span>
            <span>{formatPrice(totalPayable)}</span>
          </div>
          <div className="savings-banner">
            You will save {formatPrice(totalSavings)} on this order.
          </div>
          <button className="checkout-btn" onClick={handleCheckout}>
            Place Order
          </button>
        </aside>
      </div>
    </div>
  );
};

export default Cart;
