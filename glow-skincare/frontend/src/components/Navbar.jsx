import { NavLink, Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useTracking } from "../hooks/useTracking";

export default function Navbar() {
  const { count } = useCart();
  const location = useLocation();
  const { trackEvent } = useTracking();

  const handleNavClick = (label) => {
    trackEvent("nav_click", { label });
  };

  return (
    <nav className="navbar">
      <Link
        to="/"
        className="navbar-logo"
        onClick={() => handleNavClick("logo")}
      >
        glow<span>.</span>
      </Link>

      <div className="navbar-links">
        <NavLink
          to="/"
          end
          className={({ isActive }) => "navbar-link" + (isActive ? " active" : "")}
          onClick={() => handleNavClick("home")}
        >
          Home
        </NavLink>
        <NavLink
          to="/products"
          className={({ isActive }) => "navbar-link" + (isActive ? " active" : "")}
          onClick={() => handleNavClick("products")}
        >
          Products
        </NavLink>

        <Link
          to="/cart"
          className="cart-btn"
          onClick={() => handleNavClick("cart")}
        >
          🛒 Cart
          {count > 0 && <span className="cart-badge">{count}</span>}
        </Link>
      </div>
    </nav>
  );
}
