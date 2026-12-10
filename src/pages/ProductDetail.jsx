
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { formatPrice } from "../data";
import { getProduct } from "../services/api";
import { useCart } from "../context/CartContext";
import Header from "../components/Header";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart } = useCart();

  const isLoggedIn = Boolean(
    localStorage.getItem("chopbasket_token")
  );

  useEffect(() => {
    async function loadProduct() {
      try {
        setLoading(true);
        setError("");
        setProduct(null);
        setQuantity(1);

        const result = await getProduct(id);
        setProduct(result);
      } catch (err) {
        setError(err.message || "Unable to load this product.");
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [id]);

  function handleAddToBasket() {
    if (!isLoggedIn) {
      navigate("/login", {
        state: {
          from: `/products/${product.id}`,
          message: "Please sign in to add products to your basket.",
        },
      });
      return;
    }

    addToCart(product, quantity);
  }

  if (loading) {
    return (
      <>
        <Header />
        <div className="product-not-found">
          <p>Loading product...</p>
        </div>
      </>
    );
  }

  if (error || !product) {
    return (
      <>
        <Header />
        <div className="product-not-found">
          <h2>{error ? "Unable to load product" : "Product not found"}</h2>
          {error && <p>{error}</p>}
          <Link to="/">Return to marketplace</Link>
        </div>
      </>
    );
  }

  const availableQuantity = product.quantity || 0;
  const outOfStock = availableQuantity <= 0;

  return (
    <>
      <Header />

      <main className="product-detail-page">
        <div className="product-detail-container">
          <Link to="/" className="detail-back-link">
            ← Back to marketplace
          </Link>

          <div className="product-detail-content">
            <div className="product-detail-image">
              <img src={product.image} alt={product.name} />

              {product.tag && (
                <span className="product-image-tag">
                  {product.tag}
                </span>
              )}
            </div>

            <div className="product-detail-info">
              <span className="product-detail-category">
                {product.category}
              </span>

              <h1>{product.name}</h1>

              <p className="product-detail-rating">
                <span>★</span> {product.rating} / 5
              </p>

              <div className="product-detail-pricing">
                <h2>{formatPrice(product.price)}</h2>

                {product.oldPrice && (
                  <del>{formatPrice(product.oldPrice)}</del>
                )}
              </div>

              <p className="product-detail-description">
                {product.description}
              </p>

              <p>
                {outOfStock
                  ? "Out of stock"
                  : `${availableQuantity} available`}
              </p>

              <div className="detail-quantity">
                <span>Quantity</span>

                <div className="quantity-control">
                  <button
                    type="button"
                    disabled={quantity <= 1}
                    onClick={() =>
                      setQuantity((q) => Math.max(1, q - 1))
                    }
                  >
                    −
                  </button>

                  <span>{quantity}</span>

                  <button
                    type="button"
                    disabled={quantity >= availableQuantity}
                    onClick={() =>
                      setQuantity((q) =>
                        Math.min(availableQuantity, q + 1)
                      )
                    }
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="detail-total">
                <span>Total</span>
                <strong>
                  {formatPrice(product.price * quantity)}
                </strong>
              </div>

              <button
                type="button"
                className="product-add-button"
                onClick={handleAddToBasket}
                disabled={outOfStock}
              >
                {outOfStock
                  ? "Out of Stock"
                  : isLoggedIn
                    ? "Add to Basket"
                    : "Login to Add to Basket"}
              </button>

              {!isLoggedIn && !outOfStock && (
                <p className="detail-login-note">
                  Sign in to add this product to your basket.
                </p>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
