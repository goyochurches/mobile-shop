import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { vi } from 'vitest'
import { useProduct } from '../../../hooks/useProducts'
import { ProductDetailPage } from '../ProductDetailPage'

// --- Mocks globales ---
vi.mock('../../../hooks/useProducts', () => ({
    useProduct: vi.fn()
}))

vi.mock('../../../hooks/useCart', () => ({
    useCart: () => ({
        addToCart: vi.fn(),
        removeFromCart: vi.fn(),
        cartItems: [],
    }),
}))

const mockProduct = {
    id: '1',
    model: 'iPhone 13',
    brand: 'Apple',
    price: 999,
    cpu: 'A15 Bionic',
    ram: '4GB',
    os: 'iOS 15',
    displayResolution: '1170 x 2532 pixels',
    battery: '3095 mAh',
    primaryCamera: '12 MP',
    secondaryCamera: '12 MP',
    dimentions: '146.7 x 71.5 x 7.7 mm',
    weight: '174',
    imgUrl: 'http://example.com/iphone.jpg',
    options: {
        colors: [{ code: '#000000', name: 'Black' }],
        storages: [{ code: '64', name: '64GB' }]
    }
}

describe('ProductDetailPage', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    const renderWithRouter = (initialPath = '/product/1') => {
        render(
            <MemoryRouter initialEntries={[initialPath]}>
                <Routes>
                    <Route path="/product/:id" element={<ProductDetailPage />} />
                </Routes>
            </MemoryRouter>
        )
    }

    it('should display loading state', () => {
        useProduct.mockReturnValue({
            product: null,
            loading: true,
            error: null
        })

        renderWithRouter()

        expect(screen.getByRole('status')).toBeInTheDocument()
        expect(screen.getByTestId('loading-message')).toBeInTheDocument()
    })

    it('should display product details after loading', () => {
        useProduct.mockReturnValue({
            product: mockProduct,
            loading: false,
            error: null
        })

        renderWithRouter()

        expect(screen.queryByRole('status')).not.toBeInTheDocument()
        expect(screen.getByText(mockProduct.model)).toBeInTheDocument()
        expect(screen.getByText(new RegExp(`${mockProduct.price}€`))).toBeInTheDocument()
        expect(screen.getByText(mockProduct.cpu)).toBeInTheDocument()
        expect(screen.getByText(mockProduct.ram)).toBeInTheDocument()
    })

    it('should display error message when product is not found', () => {
        const errorMessage = 'Not Found'

        useProduct.mockReturnValue({
            product: null,
            loading: false,
            error: errorMessage
        })

        renderWithRouter('/product/999')

        const errorElement = screen.getByRole('alert')
        expect(errorElement).toBeInTheDocument()
        expect(errorElement).toHaveTextContent(`Error al cargar el producto: ${errorMessage}`)
    })

    it('should display not found message when product is null', () => {
        useProduct.mockReturnValue({
            product: null,
            loading: false,
            error: null
        })

        renderWithRouter('/product/999')

        expect(screen.getByText('Producto no encontrado')).toBeInTheDocument()
    })
})
