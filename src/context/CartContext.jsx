import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("chopbasket_cart")) || {};
    } catch {
      return {};
    }
  });
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("chopbasket_cart", JSON.stringify(cart));
  }, [cart]);

  function addToCart(product, quantity = 1) {
    setCart((current) => ({
      ...current,
      [product.id]: (current[product.id] || 0) + quantity,
    }));
  }

  function updateQuantity(productId, change) {
    setCart((current) => {
      const nextQuantity = (current[productId] || 0) + change;
      const updated = { ...current };

      if (nextQuantity <= 0) {
        delete updated[productId];
      } else {
        updated[productId] = nextQuantity;
      }

      return updated;
    });
  }

  function clearCart() {
    setCart({});
  }

  const cartCount = Object.values(cart).reduce(
    (total, quantity) => total + quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{ cart, addToCart, updateQuantity, clearCart, cartCount, cartOpen, setCartOpen }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}