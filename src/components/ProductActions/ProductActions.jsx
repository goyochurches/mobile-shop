import { useState } from 'react'
import { productApi } from '../../api/products'
import { useCart } from '../../hooks/useCart'

export function ProductActions({ product }) {
  const { updateCartCount } = useCart()
  const [selectedColor, setSelectedColor] = useState(product.options.colors[0].code)
  const [selectedStorage, setSelectedStorage] = useState(product.options.storages[0].code)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)

  const handleAddToCart = async () => {
    try {
      setLoading(true)
      setMessage(null)

      const response = await productApi.addToCart(
        product.id,
        selectedColor,
        selectedStorage
      )

      updateCartCount(response.count)

      setMessage({ type: 'success', text: '¡Producto añadido al carrito!' })
      setTimeout(() => setMessage(null), 3000)
    } catch (error) {
      setMessage({ type: 'error', text: 'Error al añadir el producto' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="d-flex flex-column gap-3">
      <div>
        <label className="form-label fw-semibold">Almacenamiento</label>
        <div className="d-flex gap-2 flex-wrap">
          {product.options.storages.map((storage) => (
            <button
              key={storage.code}
              className={`btn ${selectedStorage === storage.code
                ? 'btn-primary'
                : 'btn-outline-secondary'
                }`}
              onClick={() => setSelectedStorage(storage.code)}
            >
              {storage.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="form-label fw-semibold">Color</label>
        <div className="d-flex gap-3 flex-wrap">
          {product.options.colors.map((color) => (
            <button
              key={color.code}
              className={`rounded-circle border ${selectedColor === color.code
                ? 'border-primary border-3'
                : 'border-secondary'
                }`}
              onClick={() => setSelectedColor(color.code)}
              title={color.name}
              style={{
                backgroundColor: color.code,
                width: '50px',
                height: '50px',
                cursor: 'pointer'
              }}
            />
          ))}
        </div>
      </div>

      {message && (
        <div className={`alert ${message.type === 'success' ? 'alert-success' : 'alert-danger'}`} role="alert">
          {message.text}
        </div>
      )}

      <button
        className="btn btn-primary btn-lg w-100"
        onClick={handleAddToCart}
        disabled={loading}
      >
        {loading ? (
          <>
            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
            Añadiendo...
          </>
        ) : (
          'Añadir al carrito'
        )}
      </button>
    </div>
  )
}