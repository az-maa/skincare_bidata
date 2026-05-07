import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useTracking } from "../hooks/useTracking";
import { useCart } from "../context/CartContext";
import { products } from "../data/products";
import Toast, { useToast } from "../components/Toast";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { trackEvent } = useTracking();
  const { addItem } = useCart();
  const { toast, showToast } = useToast();
  const [added, setAdded] = useState(false);

  const product = products.find((p) => p.id === Number(id));

  useEffect(() => {
    if (product) {
      trackEvent("product_view", {
        product_id: product.id,
        product_name: product.name,
        product_price: product.price,
        product_category: product.category,
      });
    }
  }, [id]);

  if (!product) {
    return (
      <div className="page" style={{ textAlign: "center", paddingTop: "6rem" }}>
        <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>😔</div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", marginBottom: "1rem" }}>
          Product not found
        </h2>
        <Link to="/products" className="btn btn-primary">
          Back to Products
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product);
    setAdded(true);
    showToast(`✨ ${product.name} added to cart!`);

    trackEvent("add_to_cart", {
      product_id: product.id,
      product_name: product.name,
      product_price: product.price,
      product_category: product.category,
    });

    setTimeout(() => setAdded(false), 2000);
  };

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const stars = "★".repeat(Math.floor(product.rating)) + (product.rating % 1 >= 0.5 ? "½" : "");

  return (
    <>
      <div className="detail-page">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Home</Link>
          <span>›</span>
          <Link to="/products">Products</Link>
          <span>›</span>
          <span style={{ color: "var(--text-dark)" }}>{product.name}</span>
        </nav>

        <div className="detail-grid fade-in">
          {/* Image Area */}
          <div className="detail-image-area">
            <div
              className="detail-image-box"
              style={{
                background: `linear-gradient(145deg, ${product.color}80, ${product.color}30)`,
              }}
            >
              <span style={{ filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.12))" }}>
                {product.image}
              </span>
            </div>

            {/* Skin type tags */}
            <div style={{ marginTop: "1.5rem" }}>
              <p style={{ fontSize: "0.8rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-light)", marginBottom: "0.5rem" }}>
                Best For
              </p>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                {product.skinType.map((t) => (
                  <span
                    key={t}
                    style={{
                      background: "var(--lavender)",
                      color: "var(--text-mid)",
                      fontSize: "0.82rem",
                      fontWeight: 700,
                      padding: "0.3rem 0.8rem",
                      borderRadius: "999px",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Info Area */}
          <div>
            <p className="detail-eyebrow">{product.category}</p>
            <h1 className="detail-title">{product.name}</h1>
            <p className="detail-subtitle">{product.subtitle}</p>

            <div className="detail-rating">
              <span className="rating-stars">{stars}</span>
              <span className="rating-text">
                {product.rating} ({product.reviews} reviews)
              </span>
              {product.badge && (
                <span
                  style={{
                    background: "var(--text-dark)",
                    color: "var(--white)",
                    fontSize: "0.7rem",
                    fontWeight: 800,
                    padding: "0.25rem 0.75rem",
                    borderRadius: "999px",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  {product.badge}
                </span>
              )}
            </div>

            <div className="detail-price">${product.price}</div>

            <p className="detail-desc">{product.description}</p>

            {/* Ingredients */}
            <div className="detail-ingredients">
              <p className="ingredients-title">Key Ingredients</p>
              <div className="ingredients-list">
                {product.ingredients.map((ing) => (
                  <span key={ing} className="ingredient-item">
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            {/* Size info */}
            <div style={{ display: "flex", gap: "1rem", marginBottom: "2rem" }}>
              <div
                style={{
                  background: "var(--cream-deep)",
                  borderRadius: "var(--radius-md)",
                  padding: "0.75rem 1.25rem",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                }}
              >
                📦 {product.size}
              </div>
              <div
                style={{
                  background: "var(--green)",
                  borderRadius: "var(--radius-md)",
                  padding: "0.75rem 1.25rem",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  color: "var(--text-mid)",
                }}
              >
                🌿 Clean Formula
              </div>
              <div
                style={{
                  background: "var(--blush)",
                  borderRadius: "var(--radius-md)",
                  padding: "0.75rem 1.25rem",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  color: "var(--text-mid)",
                }}
              >
                💆 Dermatologist Tested
              </div>
            </div>

            <button
              className={`add-to-cart-btn ${added ? "added" : ""}`}
              onClick={handleAddToCart}
            >
              {added ? "✓ Added to Cart!" : `🛒 Add to Cart — $${product.price}`}
            </button>

            <div
              style={{
                display: "flex",
                gap: "1rem",
                marginTop: "1rem",
              }}
            >
              <button
                className="btn btn-outline"
                style={{ flex: 1, justifyContent: "center" }}
                onClick={() => {
                  trackEvent("button_click", { button: "save_for_later", product_id: product.id });
                  showToast("💜 Saved to wishlist!");
                }}
              >
                ♡ Save
              </button>
              <button
                className="btn btn-outline"
                style={{ flex: 1, justifyContent: "center" }}
                onClick={() => {
                  trackEvent("button_click", { button: "share_product", product_id: product.id });
                  showToast("🔗 Link copied!");
                }}
              >
                ↗ Share
              </button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div style={{ marginTop: "5rem" }}>
            <div className="section-header">
              <div>
                <h2 className="section-title">You Might Also Like</h2>
                <p className="section-sub">More from {product.category}</p>
              </div>
            </div>
            <div className="products-grid">
              {related.map((p, i) => (
                <div
                  key={p.id}
                  className="product-card fade-in"
                  style={{ animationDelay: `${i * 0.08}s` }}
                  onClick={() => {
                    trackEvent("product_click", {
                      product_id: p.id,
                      product_name: p.name,
                      source: "related",
                    });
                    navigate(`/products/${p.id}`);
                    window.scrollTo(0, 0);
                  }}
                  role="button"
                  tabIndex={0}
                >
                  <div
                    className="product-image-wrap"
                    style={{ background: `linear-gradient(135deg, ${p.color}60, ${p.color}20)` }}
                  >
                    <span>{p.image}</span>
                  </div>
                  <div className="product-info">
                    <p className="product-category">{p.category}</p>
                    <h3 className="product-name">{p.name}</h3>
                    <p className="product-subtitle">{p.subtitle}</p>
                    <div className="product-footer">
                      <span className="product-price">{p.price}</span>
                      <span className="product-rating">
                        <span className="star">★</span> {p.rating}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <Toast message={toast.message} visible={toast.visible} />
    </>
  );
}
