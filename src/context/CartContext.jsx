import React, { createContext, useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { storage } from '../utils/storage';
import { useCart as useCartHook } from '../hooks/useCart';

export const CartContext = createContext();

export const useCart = () => useCartHook();

export function CartProvider({ children }) {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    setCartCount(storage.getCartCount());
  }, []);

  const updateCartCount = (count) => {
    setCartCount(count);
    storage.setCartCount(count);
  };

  return (
    <CartContext.Provider value={{ cartCount, updateCartCount }}>
      {children}
    </CartContext.Provider>
  );
}

CartProvider.propTypes = {
  children: PropTypes.node.isRequired,
};