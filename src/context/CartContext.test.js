import { act, renderHook } from '@testing-library/react'
import React from 'react'
import { vi } from 'vitest'
import { CartContext, CartProvider } from '../context/CartContext'
import { storage } from '../utils/storage'


vi.mock('../utils/storage', () => ({
  storage: {
    getCartCount: vi.fn(),
    setCartCount: vi.fn()
  }
}))


function useCart() {
  const context = React.useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}

describe('CartContext', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    storage.getCartCount.mockReturnValue(0)
  })

  it('should initialize with count from storage', () => {
    storage.getCartCount.mockReturnValue(5)

    const { result } = renderHook(() => useCart(), {
      wrapper: CartProvider
    })

    expect(result.current.cartCount).toBe(5)
  })

  it('should update cart count', () => {
    const { result } = renderHook(() => useCart(), {
      wrapper: CartProvider
    })

    act(() => {
      result.current.updateCartCount(10)
    })

    expect(result.current.cartCount).toBe(10)
    expect(storage.setCartCount).toHaveBeenCalledWith(10)
  })

  it('should update storage when cart count changes', () => {
    const { result } = renderHook(() => useCart(), {
      wrapper: CartProvider
    })

    act(() => {
      result.current.updateCartCount(3)
    })

    expect(storage.setCartCount).toHaveBeenCalledWith(3)
  })

  it('should throw error when useCart is used outside provider', () => {
    expect(() => {
      renderHook(() => useCart())
    }).toThrow('useCart must be used within a CartProvider')
  })
})
