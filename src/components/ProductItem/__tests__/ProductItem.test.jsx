// src/components/ProductItem/__tests__/ProductItem.test.jsx
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { vi } from 'vitest'
import { ProductItem } from '../ProductItem'

const mockProduct = {
    id: '1',
    model: 'iPhone 13',
    brand: 'Apple',
    price: 999,
    imgUrl: '/iphone.jpg'
}

describe('ProductItem', () => {
    it('should render product information', () => {
        render(
            <BrowserRouter>
                <ProductItem product={mockProduct} />
            </BrowserRouter>
        )

        expect(screen.getByText(mockProduct.brand)).toBeInTheDocument()
        expect(screen.getByText(mockProduct.model)).toBeInTheDocument()
        expect(screen.getByText(`${mockProduct.price}€`)).toBeInTheDocument()
        expect(screen.getByRole('img')).toHaveAttribute('alt', `${mockProduct.brand} ${mockProduct.model}`)
        expect(screen.getByRole('link')).toHaveAttribute('href', `/product/${mockProduct.id}`)
    })

    it('should have lazy loading for images', () => {
        render(
            <BrowserRouter>
                <ProductItem product={mockProduct} />
            </BrowserRouter>
        )

        expect(screen.getByRole('img')).toHaveAttribute('loading', 'lazy')
    })
})