import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useTracking } from "../hooks/useTracking";
import { products, categories } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const { trackEvent } = useTracking();
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState(
    searchParams.get("category") || "all"
  );
  const [searchQuery, setSearchQuery] = useState("");

  // Sync URL param on mount
  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat) setActiveCategory(cat);
  }, []);

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    trackEvent("filter_click", { category: catId });
    if (catId === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: catId });
    }
  };

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    trackEvent("search", { query: e.target.value });
  };

  const filtered = products.filter((p) => {
    const matchCat = activeCategory === "all" || p.category === activeCategory;
    const matchSearch =
      !searchQuery ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.subtitle.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="page">
      {/* Header */}
      <div style={{ marginBottom: "2.5rem" }}>
        <p style={{ color: "var(--text-light)", fontWeight: 600, fontSize: "0.85rem", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "0.5rem" }}>
          The Full Collection
        </p>
        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2rem,4vw,3rem)",
            fontStyle: "italic",
            color: "var(--text-dark)",
            marginBottom: "0.5rem",
          }}
        >
          All Products
        </h1>
        <p style={{ color: "var(--text-mid)" }}>
          {filtered.length} product{filtered.length !== 1 ? "s" : ""}
          {activeCategory !== "all" && ` in ${activeCategory}`}
        </p>
      </div>

      {/* Search */}
      <div style={{ marginBottom: "1.5rem" }}>
        <input
          type="text"
          placeholder="🔍  Search products..."
          value={searchQuery}
          onChange={handleSearch}
          style={{
            width: "100%",
            maxWidth: "420px",
            padding: "0.75rem 1.25rem",
            borderRadius: "var(--radius-md)",
            border: "2px solid rgba(248,200,220,0.4)",
            background: "var(--white)",
            fontFamily: "'Nunito', sans-serif",
            fontSize: "0.95rem",
            color: "var(--text-dark)",
            outline: "none",
            transition: "var(--transition)",
            boxShadow: "var(--shadow-soft)",
          }}
          onFocus={(e) => (e.target.style.borderColor = "var(--blush-deep)")}
          onBlur={(e) => (e.target.style.borderColor = "rgba(248,200,220,0.4)")}
        />
      </div>

      {/* Category Pills */}
      <div className="categories-strip">
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`category-pill ${activeCategory === cat.id ? "active" : ""}`}
            onClick={() => handleCategoryChange(cat.id)}
          >
            <span>{cat.icon}</span>
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="products-grid">
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} delay={i * 0.05} />
          ))}
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "5rem 2rem", color: "var(--text-light)" }}>
          <div style={{ fontSize: "3.5rem", marginBottom: "1rem" }}>🔍</div>
          <p style={{ fontSize: "1.1rem", fontWeight: 600 }}>No products found</p>
          <p style={{ fontSize: "0.9rem" }}>Try a different search or category</p>
        </div>
      )}
    </div>
  );
}
