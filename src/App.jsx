import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./CartContext";
import { ToastProvider } from "./Toast";
import Navbar from "./Navbar";
import BottomNav from "./BottomNav";
import Home from "./Home";
import Search from "./Search";
import ProductDetail from "./ProductDetail";
import Cart from "./Cart";
import Wishlist from "./Wishlist";
import Profile from "./Profile";
import "./styles/global.css";

const App = () => {
  return (
    <BrowserRouter>
      <CartProvider>
        <ToastProvider>
          <div className="app-shell">
            <div className="app-wrapper">
              <Navbar />
              <main className="page-content">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/search" element={<Search />} />
                  <Route path="/product/:id" element={<ProductDetail />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/wishlist" element={<Wishlist />} />
                  <Route path="/profile" element={<Profile />} />
                </Routes>
              </main>
              <BottomNav />
            </div>
          </div>
        </ToastProvider>
      </CartProvider>
    </BrowserRouter>
  );
};

export default App;
