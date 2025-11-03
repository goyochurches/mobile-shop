import { Link } from 'react-router-dom'
import PropTypes from 'prop-types';

export function ProductItem({ product }) {
  return (
    <Link to={`/product/${product.id}`} className="card h-100 text-decoration-none shadow-sm hover-shadow">
      <div className="bg-light p-4" style={{ aspectRatio: '1' }}>
        <img
          src={product.imgUrl}
          alt={`${product.brand} ${product.model}`}
          className="img-fluid h-100 w-100"
          style={{ objectFit: 'contain' }}
          loading="lazy"
        />
      </div>
      <div className="card-body">
        <h6 className="text-uppercase text-muted small fw-semibold mb-2">{product.brand}</h6>
        <p className="card-title fw-bold text-dark mb-2">{product.model}</p>
        <p className="text-primary fs-5 fw-bold mb-0">{product.price}€</p>
      </div>
    </Link>
  )
}

ProductItem.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.string.isRequired,
    imgUrl: PropTypes.string.isRequired,
    brand: PropTypes.string.isRequired,
    model: PropTypes.string.isRequired,
    price: PropTypes.string.isRequired,
  }).isRequired,
};