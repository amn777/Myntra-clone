import React, { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "./ProductCard";
import { products } from "./data/products";
import "./Search.css";

const sortOptions = [
  "Relevance",
  "Price: Low to High",
  "Price: High to Low",
  "Rating",
  "Discount"
];

const categoryOptions = ["All", "Men", "Women", "Beauty", "Accessories", "Footwear"];

const Search = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("Relevance");
  const [category, setCategory] = useState(initialCategory);
  const [showSort, setShowSort] = useState(false);

  const filtered = useMemo(() => {
    let list = [...products];

    if (query.trim()) {
      const normalized = query.toLowerCase();
      list = list.filter(
        (product) =>
          product.brand.toLowerCase().includes(normalized) ||
          product.desc.toLowerCase().includes(normalized) ||
          product.category.toLowerCase().includes(normalized) ||
          product.subcategory.toLowerCase().includes(normalized)
      );
    }

    if (category !== "All") {
      list = list.filter(
        (product) => product.category === category || product.subcategory === category
      );
    }

    switch (sortBy) {
      case "Price: Low to High":
        return list.sort((a, b) => a.price - b.price);
      case "Price: High to Low":
        return list.sort((a, b) => b.price - a.price);
      case "Rating":
        return list.sort((a, b) => b.rating - a.rating);
      case "Discount":
        return list.sort((a, b) => b.off - a.off);
      default:
        return list;
    }
  }, [category, query, sortBy]);

  return (
    <div className="search-page">
      <div className="page-header">
        <h1>Explore Products</h1>
      </div>

      <div className="search-body">
        <aside className="filters-panel">
          <div className="search-input-wrap">
            <svg viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search brands, clothes and more..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            {query && (
              <button className="clear-btn" onClick={() => setQuery("")}>
                ×
              </button>
            )}
          </div>

          <div className="filters-card">
            <div className="filter-title-row">
              <h2>Categories</h2>
              <button className="sort-btn" onClick={() => setShowSort((value) => !value)}>
                Sort: {sortBy}
              </button>
            </div>

            <div className="cat-filters">
              {categoryOptions.map((item) => (
                <button
                  key={item}
                  className={`cat-filter ${category === item ? "active" : ""}`}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            {showSort && (
              <div className="sort-dropdown">
                {sortOptions.map((option) => (
                  <button
                    key={option}
                    className={`sort-option ${sortBy === option ? "active" : ""}`}
                    onClick={() => {
                      setSortBy(option);
                      setShowSort(false);
                    }}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>
        </aside>

        <section className="results-panel">
          <div className="results-info">{filtered.length} products found</div>

          {filtered.length === 0 ? (
            <div className="no-results">
              <div>🔍</div>
              <p>
                No results for <strong>{query || category}</strong>
              </p>
              <span>Try a different keyword or reset the category filter.</span>
            </div>
          ) : (
            <div className="search-grid">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Search;
