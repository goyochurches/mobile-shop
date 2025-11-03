import { createContext, useEffect, useState } from 'react'
import { storage } from '../utils/storage'
import PropTypes from 'prop-types';

export const CartContext = createContext()

export function CartProvider({ children }) {
  const [cartCount, setCartCount] = useState(() => storage.getCartCount())

  useEffect(() => {
    storage.setCartCount(cartCount)
  }, [cartCount])

  const updateCartCount = (count) => {
    setCartCount(count)
  }

  const value = {
    cartCount,
    updateCartCount,
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

CartProvider.propTypes = {
  children: PropTypes.node.isRequired,
};