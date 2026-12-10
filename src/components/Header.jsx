
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag, Menu, X } from "lucide-react";
import { logoutUser } from "../services/api";
import { useCart } from "../context/CartContext";

export default function Header() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("chopbasket_user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const { cartCount, setCartOpen } = useCart();
  const navigate = useNavigate();

  const isLoggedIn = Boolean(
    localStorage.getItem("chopbasket_token")
  );

  const handleLogout = () => {
    logoutUser();
    setUser(null);
    setCartOpen(false);
    navigate("/");
  };

  return (
    <>
      <div className="announcement">
        Fresh picks, fair prices, delivered to your doorstep.
        <span>Shop today →</span>
      </div>

      <header className="header">
        <Link to="/" className="brand" aria-label="ChopBasket home">
          <span className="brand-mark">
            C<span>.</span>
          </span>
          <span>
            chop<span>basket</span>
          </span>
        </Link>

        <nav className={mobileMenu ? "nav nav-open" : "nav"}>
          <Link to="/#shop" onClick={() => setMobileMenu(false)}>
            Shop
          </Link>
          <Link to="/#how-it-works" onClick={() => setMobileMenu(false)}>
            How it works
          </Link>
          <Link to="/#about" onClick={() => setMobileMenu(false)}>
            Our story
          </Link>
        </nav>

        <div className="header-actions">
          <button
            className="icon-button mobile-menu-button"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle menu"
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>

          {isLoggedIn ? (
            <>
              <span className="header-user">
                Hi, {user?.name?.split(" ")[0] || "Customer"}
              </span>
              <button
                className="auth-header-button logout-button"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="auth-header-button">
                Login
              </Link>
              <Link to="/register" className="auth-header-button register-button">
                Sign up
              </Link>
            </>
          )}

          <button
            className="cart-button"
            onClick={() => setCartOpen(true)}
          >
            <ShoppingBag size={18} />
            <span>Basket</span>
            <b>{cartCount}</b>
          </button>
        </div>
      </header>
    </>
  );
}
