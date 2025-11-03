const CART_COUNT_KEY = 'cart_count'

export const storage = {
  getCartCount: () => {
    const count = localStorage.getItem(CART_COUNT_KEY)
    return count ? parseInt(count, 10) : 0
  },

  setCartCount: count => {
    localStorage.setItem(CART_COUNT_KEY, count.toString())
  },

  clearCart: () => {
    localStorage.removeItem(CART_COUNT_KEY)
  },
}
