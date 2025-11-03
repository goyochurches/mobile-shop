import { Link, useParams } from 'react-router-dom'
import { ProductActions } from '../../components/ProductActions/ProductActions'
import { ProductDescription } from '../../components/ProductDescription/ProductDescription'
import { ProductImage } from '../../components/ProductImage/ProductImage'
import { useProduct } from '../../hooks/useProducts'

export function ProductDetailPage() {
  const { id } = useParams()
  const { product, loading, error } = useProduct(id)

  if (loading) {
    return (
      <div className="container py-5">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
          <p className="mt-3" data-testid="loading-message">Cargando producto...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger" role="alert">
          Error al cargar el producto: {error}
        </div>
        <Link to="/" className="btn btn-link">
          ← Volver a la lista
        </Link>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container py-5">
        <div className="alert alert-warning" role="alert">
          Producto no encontrado
        </div>
        <Link to="/" className="btn btn-link">
          ← Volver a la lista
        </Link>
      </div>
    )
  }

  return (
    <div className="container py-4">
      <Link to="/" className="btn btn-link ps-0 mb-4">
        ← Volver a la lista
      </Link>

      <div className="row g-4">
        <div className="col-md-6">
          <ProductImage
            src={product.imgUrl}
            alt={`${product.brand} ${product.model}`}
          />
        </div>

        <div className="col-md-6">
          <div className="d-flex flex-column gap-4">
            <ProductDescription product={product} />
            <ProductActions product={product} />
          </div>
        </div>
      </div>
    </div>
  )
}