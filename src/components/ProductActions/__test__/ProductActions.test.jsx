// src/components/ProductActions/__tests__/ProductActions.test.jsx
import { fireEvent, render, screen } from '@testing-library/react'
import { vi } from 'vitest'
import { productApi } from '../../../api/products'
import { CartProvider } from '../../../context/CartContext'
import { ProductActions } from '../ProductActions'

// Mock the API
vi.mock('../../../api/products')

const mockProduct = {
    id: '1',
    model: 'iPhone 13',
    brand: 'Apple',
    price: 999,
    options: {
        colors: [{ code: '#000000', name: 'Black' }],
        storages: [{ code: '64', name: '64GB' }]
    }
}

describe('ProductActions', () => {
    beforeEach(() => {
        productApi.addToCart.mockResolvedValue({ count: 1 })
    })

    it('should render with default values', () => {
        render(
            <CartProvider>
                <ProductActions product={mockProduct} />
            </CartProvider>
        )

        expect(screen.getByText('Añadir al carrito')).toBeInTheDocument()
        expect(screen.getByText('64GB')).toBeInTheDocument()
    })

    it('should call addToCart API when clicking the button', async () => {
        render(
            <CartProvider>
                <ProductActions product={mockProduct} />
            </CartProvider>
        )

        const button = screen.getByText('Añadir al carrito')
        fireEvent.click(button)

        expect(productApi.addToCart).toHaveBeenCalledWith(
            mockProduct.id,
            mockProduct.options.colors[0].code,
            mockProduct.options.storages[0].code
        )

        // Wait for the API call to resolve
        await screen.findByText('¡Producto añadido al carrito!')
    })

    it('should show error message when API call fails', async () => {
        productApi.addToCart.mockRejectedValueOnce(new Error('API Error'))

        render(
            <CartProvider>
                <ProductActions product={mockProduct} />
            </CartProvider>
        )

        const button = screen.getByText('Añadir al carrito')
        fireEvent.click(button)

        expect(await screen.findByText('Error al añadir el producto')).toBeInTheDocument()
    })
})