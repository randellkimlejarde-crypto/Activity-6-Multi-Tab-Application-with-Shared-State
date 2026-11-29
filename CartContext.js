import { createContext, useContext, useState } from 'react';

// 1. Create Context
const CartContext = createContext();

// 2. Create Provider Component
export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [isSaving, setIsSaving] = useState(false);

  // Add item to cart
  const addToCart = (item) => {
    setIsSaving(true);
    setTimeout(() => {
      setCart((prev) => [...prev, { ...item, id: Date.now() }]);
      setIsSaving(false);
    }, 1000); // show "Saving..." for 1 second
  };

  // Remove item from cart
  const removeFromCart = (itemId) => {
    setIsSaving(true);
    setTimeout(() => {
      setCart((prev) => prev.filter((item) => item.id !== itemId));
      setIsSaving(false);
    }, 1000);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, isSaving }}>
      {children}
    </CartContext.Provider>
  );
}

// 3. Custom hook to use the context easily
export function useCart() {
  return useContext(CartContext);
}
