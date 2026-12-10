
import { Link } from "react-router-dom";

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="auth-page">
      <div className="auth-brand-panel">
        <Link to="/" className="auth-logo">
          <span className="auth-logo-icon">C</span>
          ChopBasket
        </Link>

        <div className="auth-brand-content">
          <span className="auth-eyebrow">FRESHNESS DELIVERED</span>

          <h1>
            Good food.
            <br />
            Great living.
          </h1>

          <p>
            Your everyday groceries and fresh food essentials,
            delivered straight to your doorstep.
          </p>

          <div className="auth-food-decoration">
            <span>🥑</span>
            <span>🥕</span>
            <span>🍅</span>
            <span>🥬</span>
          </div>
        </div>

        <p className="auth-footer-text">
          © 2026 ChopBasket. All rights reserved.
        </p>
      </div>

      <div className="auth-form-panel">
        <div className="auth-form-container">
          <Link to="/" className="auth-mobile-logo">
            ChopBasket
          </Link>

          <div className="auth-heading">
            <h2>{title}</h2>
            <p>{subtitle}</p>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}
