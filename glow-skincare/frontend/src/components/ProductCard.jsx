import { useNavigate } from "react-router-dom";
import { useTracking } from "../hooks/useTracking";

export default function ProductCard({ product, delay = 0 }) {
  const navigate = useNavigate();
  const { trackEvent } = useTracking();

  const handleClick = () => {
    trackEvent("product_click", {
      product_id: product.id,
      product_name: product.name,
      product_category: product.category,
      product_price: product.price,
    });
    navigate(`/products/${product.id}`);
  };

  return (
    <div
      className="product-card fade-in"
      style={{
        animationDelay: `${delay}s`,
        "--card-color": product.color,
      }}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && handleClick()}
    >
      <div
        className="product-image-wrap"
        style={{ background: `linear-gradient(135deg, ${product.color}60, ${product.color}20)` }}
      >
        {product.badge && (
          <span className="product-badge">{product.badge}</span>
        )}
        <span style={{ filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.1))" }}>
          {product.image}
        </span>
      </div>

      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-subtitle">{product.subtitle}</p>

        <div className="product-footer">
          <span className="product-price">{product.price}</span>
          <span className="product-rating">
            <span className="star">★</span>
            {product.rating}
            <span style={{ color: "var(--text-light)", fontWeight: 500 }}>
              ({product.reviews})
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
