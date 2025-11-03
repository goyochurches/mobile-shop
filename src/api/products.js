const API_BASE_URL = 'https://itx-frontend-test.onrender.com/api'

export const productApi = {
  getProducts: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/product`)
      if (!response.ok) {
        throw new Error('Error fetching products')
      }
      return await response.json()
    } catch (error) {
      console.error('Error in getProducts:', error)
      throw error
    }
  },

  getProductById: async id => {
    try {
      const response = await fetch(`${API_BASE_URL}/product/${id}`)
      if (!response.ok) {
        throw new Error(`Error fetching product ${id}`)
      }
      return await response.json()
    } catch (error) {
      console.error(`Error in getProductById(${id}):`, error)
      throw error
    }
  },

  addToCart: async (productId, colorCode, storageCode) => {
    try {
      const response = await fetch(`${API_BASE_URL}/cart`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: productId,
          colorCode: colorCode,
          storageCode: storageCode,
        }),
      })

      if (!response.ok) {
        throw new Error('Error adding to cart')
      }

      return await response.json()
    } catch (error) {
      console.error('Error in addToCart:', error)
      throw error
    }
  },
}
