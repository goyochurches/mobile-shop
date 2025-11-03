import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'

export function Header() {
  const { cartCount } = useCart()
  const location = useLocation()

  const getBreadcrumbs = () => {
    const path = location.pathname
    
    if (path === '/') {
      return [{ label: 'Productos', path: '/' }]
    }
    
    if (path.startsWith('/product/')) {
      return [
        { label: 'Productos', path: '/' },
        { label: 'Detalles', path: path }
      ]
    }
    
    return []
  }

  const breadcrumbs = getBreadcrumbs()

  return (
    <header className="bg-white shadow-sm sticky-top">
      <div className="container">
        <div className="d-flex align-items-center justify-content-between py-3">
          <Link to="/" className="navbar-brand d-flex align-items-center text-decoration-none">
            <span className="fs-4 me-2">📱</span>
            <span className="fw-bold text-primary">Mobile Shop</span>
          </Link>

          <nav aria-label="breadcrumb" className="flex-grow-1 mx-4">
            <ol className="breadcrumb mb-0">
              {breadcrumbs.map((crumb, index) => (
                <li 
                  key={crumb.path} 
                  className={`breadcrumb-item ${index === breadcrumbs.length - 1 ? 'active' : ''}`}
                  aria-current={index === breadcrumbs.length - 1 ? 'page' : undefined}
                >
                  {index === breadcrumbs.length - 1 ? (
                    crumb.label
                  ) : (
                    <Link to={crumb.path}>{crumb.label}</Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="d-flex align-items-center bg-light rounded-pill px-3 py-2">
            <span className="fs-5 me-2">🛒</span>
            <span className="badge bg-primary rounded-pill">{cartCount}</span>
          </div>
        </div>
      </div>
    </header>
  )
}