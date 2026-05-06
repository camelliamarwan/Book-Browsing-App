/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  function addToCart(book) {
    setCartItems((prev) => {
      const exists = prev.find((item) => item.key === book.key);
      if (exists) return prev;
      return [...prev, book];
    });
  }

  function removeFromCart(bookKey) {
    setCartItems((prev) => prev.filter((item) => item.key !== bookKey));
  }

  function clearCart() {
    setCartItems([]);
  }

  const cartCount = cartItems.length;

  const value = { cartItems, cartCount, addToCart, removeFromCart, clearCart };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}