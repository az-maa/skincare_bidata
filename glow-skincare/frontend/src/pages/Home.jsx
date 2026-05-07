import { Link, useNavigate } from "react-router-dom";
import { useTracking } from "../hooks/useTracking";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

const homeCategories = [
  { label: "Serums", icon: "💧", cat: "serums" },
  { label: "Moisturizers", icon: "☁️", cat: "moisturizers" },
  { label: "Cleansers", icon: "🫧", cat: "cleansers" },
  { label: "Sunscreen", icon: "☀️", cat: "sunscreen" },
  { label: "Masks", icon: "🌿", cat: "masks" },
  { label: "Eye Care", icon: "👁️", cat: "eye-care" },
  { label: "Lip Care", icon: "💋", cat: "lip-care" },
  { label: "View All", icon: "✨", cat: "all" },
];

export default function Home() {
  const { trackEvent } = useTracking();
  const navigate = useNavigate();
  const featured = products.slice(0, 4);

  const handleShopNow = () => {
    trackEvent("button_click", { button: "hero_shop_now" });
    navigate("/products");
  };

  const handleLearnMore = () => {
    trackEvent("button_click", { button: "hero_learn_more" });
  };

  const handleCategoryClick = (cat, label) => {
    trackEvent("category_click", { category: cat, label });
    navigate(cat === "all" ? "/products" : `/products?category=${cat}`);
  };

  const handleViewAll = () => {
    trackEvent("button_click", { button: "view_all_featured" });
    navigate("/products");
  };

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-eyebrow fade-in">
            🌿 Clean Beauty, Clinically Tested
          </div>

          <h1 className="hero-title fade-in-2">
            Skin that <span className="highlight">glows</span> from
            <br />within
          </h1>

          <p className="hero-desc fade-in-3">
            Thoughtfully crafted skincare with dermatologist-tested formulas.
            Because your skin deserves ingredients you can actually pronounce.
          </p>

          <div className="hero-actions fade-in-4">
            <button className="btn btn-primary btn-lg" onClick={handleShopNow}>
              Shop Now →
            </button>
            <button className="btn btn-outline btn-lg" onClick={handleLearnMore}>
              Our Story
            </button>
          </div>

          <div className="hero-stats fade-in-4">
            <div className="stat-item">
              <div className="stat-number">50k+</div>
              <div className="stat-label">Happy Skin Days</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">Clean Ingredients</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">4.8★</div>
              <div className="stat-label">Average Rating</div>
            </div>
          </div>
        </div>

        <div className="hero-visual fade-in-2">
          <div className="hero-blob">🌸</div>

          <div className="hero-floating-card card-1">
            ✨ Bestseller Alert!
          </div>
          <div className="hero-floating-card card-2">
            🌿 100% Clean Formula
          </div>
          <div className="hero-floating-card card-3">
            💜 Dermatologist Tested
          </div>
        </div>
      </section>

      {/* ── Categories ───────────────────────────────────────── */}
      <div className="home-categories">
        {homeCategories.map((cat) => (
          <div
            key={cat.cat}
            className="home-cat-item"
            onClick={() => handleCategoryClick(cat.cat, cat.label)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && handleCategoryClick(cat.cat, cat.label)}
          >
            <span className="home-cat-icon">{cat.icon}</span>
            <span className="home-cat-name">{cat.label}</span>
          </div>
        ))}
      </div>

      {/* ── Featured Products ─────────────────────────────────── */}
      <section className="section">
        <div className="section-header">
          <div>
            <h2 className="section-title">Fan Favorites</h2>
            <p className="section-sub">Our most-loved, most-reviewed products</p>
          </div>
          <button className="btn btn-outline" onClick={handleViewAll}>
            View All →
          </button>
        </div>

        <div className="products-grid">
          {featured.map((p, i) => (
            <ProductCard key={p.id} product={p} delay={i * 0.08} />
          ))}
        </div>
      </section>

      {/* ── Brand Banner ─────────────────────────────────────── */}
      <section
        style={{
          background: "linear-gradient(135deg, var(--cream-deep) 0%, var(--lavender) 100%)",
          margin: "0 5vw 5rem",
          borderRadius: "var(--radius-xl)",
          padding: "4rem",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🌸</div>
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(1.6rem,3vw,2.4rem)",
            fontStyle: "italic",
            marginBottom: "1rem",
            color: "var(--text-dark)",
          }}
        >
          Real ingredients. Real results.
        </h2>
        <p
          style={{
            color: "var(--text-mid)",
            maxWidth: "520px",
            margin: "0 auto 2rem",
            lineHeight: 1.8,
          }}
        >
          Every Glow formula is developed with dermatologists, free from parabens,
          sulfates, and synthetic fragrances. Clean beauty that actually works.
        </p>
        <button
          className="btn btn-primary btn-lg"
          onClick={() => {
            trackEvent("button_click", { button: "banner_learn_more" });
          }}
        >
          Learn More
        </button>
      </section>
    </>
  );
}
