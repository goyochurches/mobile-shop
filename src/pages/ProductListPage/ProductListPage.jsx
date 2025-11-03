import { useMemo, useState } from 'react'
import { ProductItem } from '../../components/ProductItem/ProductItem'
import { Search } from '../../components/Search/Search'
import { useProducts } from '../../hooks/useProducts'

export function ProductListPage() {
  const { products, loading, error } = useProducts()
  const [searchTerm, setSearchTerm] = useState('')

  // Filtrar productos en tiempo real
  const filteredProducts = useMemo(() => {
    if (!searchTerm.trim()) return products

    const term = searchTerm.toLowerCase()
    return products.filter(
      (product) =>
        product.brand.toLowerCase().includes(term) ||
        product.model.toLowerCase().includes(term)
    )
  }, [products, searchTerm])

  if (loading) {
    return (
      <div className="container py-5">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Cargando productos...</span>
          </div>
          <p className="mt-3">Cargando productos...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger" role="alert">
          Error al cargar los productos: {error}
        </div>
      </div>
    )
  }

  return (
    <div className="container py-4">
      <div className="mb-4 d-flex justify-content-end">
        <Search value={searchTerm} onChange={setSearchTerm} />
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-5">
          {searchTerm ? (
            <>
              <p className="fs-5 text-muted mb-3">No se encontraron productos para &quot;{searchTerm}&quot;</p>
              <button 
                className="btn btn-primary"
                onClick={() => setSearchTerm('')}
              >
                Limpiar búsqueda
              </button>
            </>
          ) : (
            <p className="fs-5 text-muted">No hay productos disponibles</p>
          )}
        </div>
      ) : (
        <>
          {searchTerm && (
            <div className="mb-3 text-muted">
              <p>
                {filteredProducts.length} resultado{filteredProducts.length !== 1 ? 's' : ''} para &quot;{searchTerm}&quot;
              </p>
            </div>
          )}

          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4">
            {filteredProducts.map((product) => (
              <div key={product.id} className="col">
                <ProductItem product={product} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}