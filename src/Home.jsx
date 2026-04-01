import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductCard from "./ProductCard";
import { products, categories, banners } from "./data/products";
import "./Home.css";

const tabs = ["For You", "Men", "Women", "Beauty", "Accessories"];

const Home = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("For You");
  const [bannerIdx, setBannerIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setBannerIdx((value) => (value + 1) % banners.length);
    }, 3500);

    return () => window.clearInterval(timer);
  }, []);

  const filteredProducts =
    activeTab === "For You"
      ? products
      : products.filter((product) => product.category === activeTab);

  const banner = banners[bannerIdx];

  return (
    <div className="home-page">
      <section className="hero-strip">
        <div className="hero-copy">
          <p className="hero-eyebrow">Fashion destination</p>
          <h1>Modern Myntra-style storefront, now desktop friendly too.</h1>
          <p>
            Browse trending looks, jump into categories, and explore a cleaner
            web layout without losing the mobile-first feel.
          </p>
        </div>
        <button className="hero-cta" onClick={() => navigate("/search")}>
          Start Shopping
        </button>
      </section>

      <div className="search-bar" onClick={() => navigate("/search")}>
        <svg viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <span>Search for brands, clothes, footwear and more</span>
      </div>

      <div className="tabs-scroll">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`tab ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <section className="banner" style={{ background: banner.bg }}>
        <div className="banner-text">
          <div className="banner-label">{banner.label}</div>
          <h2 className="banner-title">{banner.title}</h2>
          <p className="banner-sub">{banner.sub}</p>
          <button className="banner-btn" onClick={() => navigate("/search")}>
            Shop Now
          </button>
        </div>
        <div className="banner-emoji">{banner.emoji}</div>
      </section>

      <div className="banner-dots">
        {banners.map((_, index) => (
          <span key={index} className={`dot ${index === bannerIdx ? "active" : ""}`} />
        ))}
      </div>

      <section className="home-section">
        <div className="section-head">
          <h2>Shop by Category</h2>
        </div>
        <div className="categories-grid">
          {categories.map((category) => (
            <button
              key={category.label}
              className="cat-item"
              onClick={() => navigate(`/search?category=${category.filter}`)}
            >
              <span className="cat-circle" style={{ background: category.bg }}>
                {category.emoji}
              </span>
              <span className="cat-label">{category.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="home-section">
        <div className="section-head">
          <h2>{activeTab === "For You" ? "Trending Now" : `${activeTab} Picks`}</h2>
          <span className="product-count">{filteredProducts.length} items</span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-emoji">🔍</div>
            <p>No products found in this category.</p>
          </div>
        ) : (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
