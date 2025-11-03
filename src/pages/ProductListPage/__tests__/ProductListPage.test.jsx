import { render, screen, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { vi } from 'vitest'
import { productApi } from '../../../api/products'
import { ProductListPage } from '../ProductListPage'

vi.mock('../../../api/products')

const mockProducts = [
    { id: '1', model: 'iPhone 13', brand: 'Apple', price: 999, imgUrl: 'http://example.com/iphone.jpg' },
    { id: '2', model: 'Galaxy S21', brand: 'Samsung', price: 899, imgUrl: 'http://example.com/galaxy.jpg' }
]

describe('ProductListPage', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('should display loading state', async () => {
        productApi.getProducts.mockImplementation(
            () => new Promise(() => { })
        )

        render(
            <BrowserRouter>
                <ProductListPage />
            </BrowserRouter>
        )

        const loadingElements = screen.getAllByText('Cargando productos...');
        expect(loadingElements.length).toBeGreaterThan(0);
        expect(loadingElements[0]).toBeInTheDocument()
    })

    it('should display products after loading', async () => {
        productApi.getProducts.mockResolvedValue(mockProducts)

        render(
            <BrowserRouter>
                <ProductListPage />
            </BrowserRouter>
        )

        await waitFor(() => {
            expect(screen.getByText('iPhone 13')).toBeInTheDocument()
            expect(screen.getByText('Galaxy S21')).toBeInTheDocument()
        })
    })

    it('should display error message when API fails', async () => {
        productApi.getProducts.mockRejectedValue(new Error('API Error'))

        render(
            <BrowserRouter>
                <ProductListPage />
            </BrowserRouter>
        )

        await waitFor(() => {
            const errorElement = screen.getByText(/error al cargar los productos/i);
            expect(errorElement).toBeInTheDocument();
            expect(errorElement).toHaveTextContent('Error al cargar los productos: API Error');
        })
    })
})