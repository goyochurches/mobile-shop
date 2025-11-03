// src/components/Header/__tests__/Header.test.jsx
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { vi } from 'vitest'
import { CartContext, CartProvider } from '../../../context/CartContext'
import { Header } from '../Header'

describe('Header', () => {
    it('should render the logo and cart icon', () => {
        render(
            <BrowserRouter>
                <CartProvider>
                    <Header />
                </CartProvider>
            </BrowserRouter>
        )

        expect(screen.getByText('Mobile Shop')).toBeInTheDocument()
        expect(screen.getByRole('link', { name: /mobile shop/i })).toHaveAttribute('href', '/')
        expect(screen.getByText('🛒')).toBeInTheDocument()
    })

    it('should display cart count', () => {
        // Mock the cart count
        const cartCount = 3
        const mockCartContext = {
            cartCount,
            updateCartCount: vi.fn()
        }

        render(
            <BrowserRouter>
                <CartContext.Provider value={mockCartContext}>
                    <Header />
                </CartContext.Provider>
            </BrowserRouter>
        )

        expect(screen.getByText(cartCount.toString())).toBeInTheDocument()
    })
})