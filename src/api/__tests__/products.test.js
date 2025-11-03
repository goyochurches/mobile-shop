// src/api/__tests__/products.test.js
import { vi } from 'vitest'
import { productApi } from '../products'

describe('productApi', () => {
  const originalFetch = global.fetch

  beforeEach(() => {
    global.fetch = vi.fn()
    vi.clearAllMocks()
  })    

  afterEach(() => {
    global.fetch = originalFetch
  })

  describe('getProducts', () => {
    it('should fetch products successfully', async () => {
      const mockProducts = [{ id: '1', name: 'iPhone' }]
      const mockResponse = {
        ok: true,
        json: vi.fn().mockResolvedValue(mockProducts)
      }
      global.fetch.mockResolvedValue(mockResponse)

      const result = await productApi.getProducts()
      expect(result).toEqual(mockProducts)
      expect(global.fetch).toHaveBeenCalledWith('https://itx-frontend-test.onrender.com/api/product')
    })

    it('should throw an error when fetch fails', async () => {
      global.fetch.mockRejectedValue(new Error('Network error'))
      
      await expect(productApi.getProducts()).rejects.toThrow('Network error')
    })
  })

  describe('addToCart', () => {
    it('should add product to cart successfully', async () => {
      const mockResponse = { count: 1 }
      global.fetch.mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue(mockResponse)
      })

      const productId = '1'
      const colorCode = 'black'
      const storageCode = '64'

      const result = await productApi.addToCart(productId, colorCode, storageCode)
      
      expect(result).toEqual(mockResponse)
      expect(global.fetch).toHaveBeenCalledWith(
        'https://itx-frontend-test.onrender.com/api/cart',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            id: productId,
            colorCode,
            storageCode
          })
        }
      )
    })

    it('should throw an error when API returns error', async () => {
      global.fetch.mockResolvedValue({
        ok: false,
        status: 400,
        json: vi.fn().mockResolvedValue({ error: 'Invalid data' })
      })

      await expect(
        productApi.addToCart('1', 'black', '64')
      ).rejects.toThrow('Error adding to cart')
    })
  })
})