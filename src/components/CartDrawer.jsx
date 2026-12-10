
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Minus,
  Plus,
  Trash2,
  X,
  CheckCircle,
} from "lucide-react";

import { formatPrice } from "../data";
import { getProducts, createOrders } from "../services/api";
import { useCart } from "../context/CartContext";

export default function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    updateQuantity,
    cartCount,
    clearCart,
  } = useCart();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!cartOpen) return;

    async function loadProducts() {
      try {
        setLoading(true);
        setError("");
        setSuccess("");

        const result = await getProducts();
        setProducts(result);
      } catch (err) {
        setError(err.message || "Unable to load basket items.");
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, [cartOpen]);

  const cartItems = products.filter(
    (product) => cart[product.id]
  );

  const subtotal = cartItems.reduce(
    (sum, product) => sum + product.price * cart[product.id],
    0
  );

  async function checkout() {
    if (cartItems.length === 0) return;

    try {
      setIsCheckingOut(true);
      setError("");
      setSuccess("");

      const items = cartItems.map((product) => ({
        product_id: product.id,
        quantity: cart[product.id],
      }));

      const result = await createOrders(items);

      clearCart();

      setSuccess(
        `${result.total_orders} order(s) placed successfully!`
      );
    } catch (err) {
      setError(err.message || "Unable to place your order.");
    } finally {
      setIsCheckingOut(false);
    }
  }

  return (
    <>
      {cartOpen && (
        <div
          className="drawer-backdrop"
          onClick={() => {
            if (!isCheckingOut) setCartOpen(false);
          }}
        >
          <aside
            className="cart-drawer"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="drawer-heading">
              <div>
                <span className="eyebrow">YOUR ORDER</span>
                <h2>Your basket ({cartCount})</h2>
              </div>

              <button
                className="icon-button"
                onClick={() => setCartOpen(false)}
                aria-label="Close basket"
                disabled={isCheckingOut}
              >
                <X />
              </button>
            </div>

            {loading ? (
              <div className="cart-empty">
                <p>Loading your basket...</p>
              </div>
            ) : success ? (
              <div className="cart-empty">
                <CheckCircle size={42} color="green" />
                <h3>Order placed!</h3>
                <p>{success}</p>
                <p>Your orders have been created with pending status.</p>

                <button
                  className="primary-button"
                  onClick={() => setCartOpen(false)}
                >
                  Continue shopping <ArrowRight size={16} />
                </button>
              </div>
            ) : error ? (
              <div className="cart-empty">
                <h3>Something went wrong</h3>
                <p>{error}</p>
              </div>
            ) : cartItems.length === 0 ? (
              <div className="cart-empty">
                <span>🧺</span>
                <h3>Your basket is empty</h3>
                <p>Find something delicious in the shop.</p>

                <button
                  className="primary-button"
                  onClick={() => setCartOpen(false)}
                >
                  Browse food <ArrowRight size={16} />
                </button>
              </div>
            ) : (
              <>
                <div className="cart-list">
                  {cartItems.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <img src={item.image} alt={item.name} />

                      <div className="cart-item-info">
                        <strong>{item.name}</strong>
                        <span>{formatPrice(item.price)}</span>

                        <div className="quantity-control">
                          <button
                            disabled={isCheckingOut}
                            onClick={() =>
                              updateQuantity(item.id, -1)
                            }
                          >
                            <Minus size={13} />
                          </button>

                          <b>{cart[item.id]}</b>

                          <button
                            disabled={
                              isCheckingOut ||
                              cart[item.id] >= item.quantity
                            }
                            onClick={() =>
                              updateQuantity(item.id, 1)
                            }
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                      </div>

                      <button
                        className="remove-item"
                        disabled={isCheckingOut}
                        onClick={() =>
                          updateQuantity(item.id, -cart[item.id])
                        }
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <div>
                    <span>Subtotal</span>
                    <strong>{formatPrice(subtotal)}</strong>
                  </div>

                  <div>
                    <span>Delivery</span>
                    <span>Calculated later</span>
                  </div>

                  <button
                    className="checkout-button"
                    onClick={checkout}
                    disabled={isCheckingOut}
                  >
                    {isCheckingOut
                      ? "Placing order..."
                      : "Place Order"}

                    {!isCheckingOut && <ArrowRight size={17} />}
                  </button>

                  <small>
                    Your order will be created with pending status.
                  </small>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
