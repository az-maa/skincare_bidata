import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useTracking } from "../hooks/useTracking";
import Toast, { useToast } from "../components/Toast";

export default function Cart() {
  const { cart, removeItem, updateQty, clearCart, total, count } = useCart();
  const { trackEvent } = useTracking();
  const { toast, showToast } = useToast();
  const navigate = useNavigate();

  const handleRemove = (item) => {
    removeItem(item.id);
    trackEvent("remove_from_cart", {
      product_id: item.id,
      product_name: item.name,
      product_price: item.price,
    });
  };

  const handleQtyChange = (item, newQty) => {
    updateQty(item.id, newQty);
    trackEvent("cart_qty_change", {
      product_id: item.id,
      product_name: item.name,
      new_qty: newQty,
    });
  };

  const handleCheckout = () => {
    trackEvent("checkout_start", {
      item_count: count,
      cart_total: total,
      items: cart.items.map((i) => ({ id: i.id, name: i.name, qty: i.qty, price: i.price })),
    });
    showToast("🎉 Order placed! Thank you for shopping with Glow.");
    setTimeout(() => {
      clearCart();
      navigate("/");
    }, 2000);
  };

  if (cart.items.length === 0) {
    return (
      <div className="cart-page">
        <div className="empty-cart">
          <span className="empty-cart-emoji">🛒</span>
          <h2>Your cart is empty</h2>
          <p style={{ marginBottom: "2rem" }}>
            Looks like you haven't added anything yet.
          </p>
          <Link to="/products" className="btn btn-primary btn-lg">
            Start Shopping →
          </Link>
        </div>
      </div>
    );
  }

  const shipping = total >= 50 ? 0 : 4.99;
  const grandTotal = total + shipping;

  return (
    <>
      <div className="cart-page">
        {/* Header */}
        <div style={{ marginBottom: "2.5rem" }}>
          <p style={{ color: "var(--text-light)", fontWeight: 600, fontSize: "0.85rem", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "0.5rem" }}>
            {count} item{count !== 1 ? "s" : ""}
          </p>
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem,4vw,3rem)",
              fontStyle: "italic",
              color: "var(--text-dark)",
            }}
          >
            Your Cart
          </h1>
        </div>

        <div className="cart-layout">
          {/* Items */}
          <div className="cart-items">
            {cart.items.map((item) => (
              <div key={item.id} className="cart-item fade-in">
                {/* Emoji image */}
                <div
                  className="cart-item-emoji"
                  style={{
                    background: `linear-gradient(135deg, ${item.color}60, ${item.color}20)`,
                  }}
                >
                  {item.image}
                </div>

                {/* Info */}
                <div>
                  <p className="cart-item-name">{item.name}</p>
                  <p className="cart-item-subtitle">{item.subtitle}</p>
                  <div className="qty-control">
                    <button
                      className="qty-btn"
                      onClick={() => handleQtyChange(item, item.qty - 1)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="qty-value">{item.qty}</span>
                    <button
                      className="qty-btn"
                      onClick={() => handleQtyChange(item, item.qty + 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Price + remove */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.75rem" }}>
                  <p className="cart-item-price">${(item.price * item.qty).toFixed(2)}</p>
                  <button
                    className="remove-btn"
                    onClick={() => handleRemove(item)}
                    aria-label="Remove item"
                    title="Remove"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}

            {/* Continue shopping */}
            <div style={{ marginTop: "0.5rem" }}>
              <Link
                to="/products"
                className="btn btn-outline"
                onClick={() => trackEvent("button_click", { button: "continue_shopping" })}
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>

          {/* Summary */}
          <div className="cart-summary fade-in-2">
            <h2 className="summary-title">Order Summary</h2>

            <div className="summary-line">
              <span>Subtotal ({count} items)</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="summary-line">
              <span>Shipping</span>
              <span style={{ color: shipping === 0 ? "var(--green-deep)" : "inherit" }}>
                {shipping === 0 ? "FREE 🎉" : `$${shipping.toFixed(2)}`}
              </span>
            </div>

            {shipping > 0 && (
              <div
                style={{
                  background: "var(--blush)",
                  borderRadius: "var(--radius-sm)",
                  padding: "0.75rem 1rem",
                  fontSize: "0.82rem",
                  fontWeight: 700,
                  color: "var(--text-mid)",
                  margin: "0.5rem 0",
                }}
              >
                🌸 Add ${(50 - total).toFixed(2)} more for free shipping!
              </div>
            )}

            <div className="summary-total">
              <span>Total</span>
              <span>${grandTotal.toFixed(2)}</span>
            </div>

            <button className="checkout-btn" onClick={handleCheckout}>
              Checkout — ${grandTotal.toFixed(2)} →
            </button>

            <div
              style={{
                marginTop: "1.25rem",
                display: "flex",
                gap: "0.5rem",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              {["🔒 Secure", "🌿 Eco Packed", "🚚 Fast Ship"].map((label) => (
                <span
                  key={label}
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--text-light)",
                    fontWeight: 600,
                  }}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Toast message={toast.message} visible={toast.visible} />
    </>
  );
}
