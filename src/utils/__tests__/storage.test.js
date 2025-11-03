// src/utils/__tests__/storage.test.js
import { vi } from 'vitest'
import { storage } from '../storage'

describe('storage', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear()
    vi.clearAllMocks()
  })

  describe('getCartCount', () => {
    it('should return 0 when no count is stored', () => {
      expect(storage.getCartCount()).toBe(0)
    })

    it('should return the stored count', () => {
      localStorage.setItem('cart_count', '5')
      expect(storage.getCartCount()).toBe(5)
    })

    it('should return 0 for invalid stored value', () => {
      localStorage.setItem('cartCount', 'invalid')
      expect(storage.getCartCount()).toBe(0)
    })
  })

  describe('setCartCount', () => {
    beforeEach(() => {
      vi.spyOn(Storage.prototype, 'setItem')
    })

    afterEach(() => {
      vi.restoreAllMocks()
    })

    it('should store the count in localStorage', () => {
      storage.setCartCount(10)
      expect(localStorage.setItem).toHaveBeenCalledWith('cart_count', '10')
    })
  })
})