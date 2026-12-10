
import { useMemo, useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Search,
  Plus,
  Star,
  ArrowRight,
  Truck,
  ShieldCheck,
  Leaf,
  Clock,
} from "lucide-react";
import { formatPrice } from "../data";
import { getProducts } from "../services/api";
import { useCart } from "../context/CartContext";
import Header from "../components/Header";



function HomePage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const { addToCart: addCartItem } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const isLoggedIn = Boolean(
    localStorage.getItem("chopbasket_token")
  );

  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true);
        setError("");

        const result = await getProducts();
        setProducts(result);
      } catch (err) {
        setError(err.message || "Unable to load products.");
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const categories = useMemo(
    () => ["All", ...new Set(products.map((product) => product.category))],
    [products]
  );

  const visibleProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All" ||
        product.category === activeCategory;

      const matchesSearch = `${product.name} ${product.category}`
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [products, activeCategory, search]);

  const addToCart = (product) => {
    if (!isLoggedIn) {
      navigate("/login", {
        state: {
          from: location.pathname,
          message: "Please sign in to add products to your basket.",
        },
      });
      return;
    }

    addCartItem(product, 1);

    setNotice(`${product.name} added to your basket`);
    window.setTimeout(() => setNotice(""), 2200);
  };


  return (
    <div className="site-shell">
      <Header />

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> GOOD FOOD. GOOD MOOD.</div>
            <h1>Your everyday<br />food shop, <em>made easy.</em></h1>
            <p>From farm-fresh produce to meals you'll love, get the good stuff without the market stress.</p>
            <div className="hero-actions">
              <a className="primary-button" href="#shop">Start shopping <ArrowRight size={17} /></a>
              <div className="delivery-note"><span className="delivery-icon"><Truck size={17} /></span><span><strong>Quick delivery</strong><small>Right to your door</small></span></div>
            </div>
            <div className="hero-proof"><div className="avatar-stack"><span>👩🏽</span><span>👨🏾</span><span>👩🏿</span><span>👨🏽</span></div><div><strong>1,200+ happy shoppers</strong><small>Good food brings us together.</small></div></div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-wrap"><img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=90" alt="Fresh colourful vegetables and produce" /></div>
            <div className="floating-card fresh-card"><span className="fresh-icon">🌿</span><span><strong>Fresh from the source</strong><small>Picked with care</small></span></div>
            <div className="floating-card rating-card"><div className="rating-stars">★★★★★</div><strong>4.9/5</strong><small>Customer rating</small></div>
            <div className="hero-sun"></div>
          </div>
          <div className="hero-decoration">FRESH · LOCAL · DELICIOUS</div>
        </section>

        <section className="benefits" id="how-it-works">
          <div className="benefit"><span><Leaf size={20} /></span><div><strong>Fresh, always</strong><small>Quality you can taste</small></div></div>
          <div className="benefit"><span><Truck size={20} /></span><div><strong>Easy delivery</strong><small>To your doorstep</small></div></div>
          <div className="benefit"><span><ShieldCheck size={20} /></span><div><strong>Secure checkout</strong><small>Shop with confidence</small></div></div>
          <div className="benefit"><span><Clock size={20} /></span><div><strong>Save your time</strong><small>More time for life</small></div></div>
        </section>

        <section className="shop-section" id="shop">
          <div className="section-heading">
            <div><div className="eyebrow">THE GOOD STUFF</div><h2>Fresh picks for <em>you.</em></h2><p>Everyday essentials and tasty favourites, all in one basket.</p></div>
            <div className="search-box"><Search size={18} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search food..." aria-label="Search food" /></div>
          </div>
          <div className="category-row">
            <div className="categories">{categories.map((category) => <button key={category} className={activeCategory === category ? "category active" : "category"} onClick={() => setActiveCategory(category)}>{category}</button>)}</div>
            <span className="result-count">{visibleProducts.length} products</span>
          </div>
         
<div className="product-grid">
  {loading && (
    <p className="loading-message">Loading products...</p>
  )}

  {!loading && !error && visibleProducts.map((product) => (
    <article className="product-card" key={product.id}>
      <div className="product-image">
        <Link to={`/products/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
          />
        </Link>

        {product.tag && (
          <span className="product-tag">{product.tag}</span>
        )}

        <button
          className="quick-add"
          onClick={() => addToCart(product)}
          aria-label={`Add ${product.name} to basket`}
        >
          <Plus size={19} />
        </button>
      </div>

      <div className="product-info">
        <div className="product-meta">
          <span>{product.category}</span>
          <span className="product-rating">
            <Star size={13} fill="currentColor" /> {product.rating}
          </span>
        </div>

        <h3>
          <Link
            to={`/products/${product.id}`}
            className="product-title-link"
          >
            {product.name}
          </Link>
        </h3>

        <p>{product.description}</p>

        <div className="product-bottom">
          <div>
            <strong>{formatPrice(product.price)}</strong>

            {product.oldPrice && (
              <del>{formatPrice(product.oldPrice)}</del>
            )}
          </div>

          <button
            className="add-button"
            onClick={() => addToCart(product)}
          >
            Add to basket <Plus size={14} />
          </button>
        </div>
      </div>
    </article>
  ))}
</div>

{error && (
  <div className="empty-state">
    <h3>Couldn't load products</h3>
    <p>{error}</p>
    <button
      className="text-button"
      onClick={() => window.location.reload()}
    >
      Try again
    </button>
  </div>
)}

{!loading && !error && visibleProducts.length === 0 && (
  <div className="empty-state">
    <span>🥬</span>
    <h3>No food found</h3>
    <p>Try another search or category.</p>
    <button
      className="text-button"
      onClick={() => {
        setSearch("");
        setActiveCategory("All");
      }}
    >
      Clear filters
    </button>
  </div>
)}

        </section>

        <section className="promo" id="about"><div className="promo-art">🥕<span>🍅</span><b>🥑</b></div><div><div className="eyebrow">A BETTER WAY TO SHOP</div><h2>Good food should<br />be <em>easy to find.</em></h2><p>We bring fresh ingredients and everyday favourites together, so you can spend less time shopping and more time enjoying what matters.</p><a href="#shop" className="promo-link">Explore the shop <ArrowRight size={16} /></a></div><div className="promo-stamp">MADE FOR<br />EVERYDAY<br /><strong>GOODNESS</strong></div></section>
      </main>

      <footer className="footer"><a className="brand footer-brand" href="#"><span className="brand-mark">C<span>.</span></span><span>chop<span>basket</span></span></a><p>Good food. Easy living. Every day.</p><span className="copyright">© 2026 ChopBasket. Made for hungry days.</span></footer>

      {notice && <div className="toast">{notice}</div>}
   
    </div>
  );
}

export default HomePage