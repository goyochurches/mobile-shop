import PropTypes from 'prop-types';

export function ProductDescription({ product }) {
  return (
    <div>
      <div className="mb-4">
        <span className="text-uppercase text-muted small fw-semibold d-block mb-2">{product.brand}</span>
        <h1 className="display-5 fw-bold mb-3">{product.model}</h1>
        <p className="text-primary fs-2 fw-bold">{product.price}€</p>
      </div>

      <div>
        <h2 className="h4 fw-bold mb-3">Especificaciones</h2>
        
        <div className="list-group list-group-flush">
          <div className="list-group-item d-flex px-0">
            <span className="fw-semibold text-muted" style={{ minWidth: '140px' }}>CPU:</span>
            <span className="flex-grow-1">{product.cpu}</span>
          </div>

          <div className="list-group-item d-flex px-0">
            <span className="fw-semibold text-muted" style={{ minWidth: '140px' }}>RAM:</span>
            <span className="flex-grow-1">{product.ram}</span>
          </div>

          <div className="list-group-item d-flex px-0">
            <span className="fw-semibold text-muted" style={{ minWidth: '140px' }}>Sistema Operativo:</span>
            <span className="flex-grow-1">{product.os}</span>
          </div>

          <div className="list-group-item d-flex px-0">
            <span className="fw-semibold text-muted" style={{ minWidth: '140px' }}>Resolución:</span>
            <span className="flex-grow-1">{product.displayResolution}</span>
          </div>

          <div className="list-group-item d-flex px-0">
            <span className="fw-semibold text-muted" style={{ minWidth: '140px' }}>Batería:</span>
            <span className="flex-grow-1">{product.battery}</span>
          </div>

          {product.primaryCamera && product.secondaryCamera &&
            <div className="list-group-item d-flex px-0">
              <span className="fw-semibold text-muted" style={{ minWidth: '140px' }}>Cámaras:</span>
              <span className="flex-grow-1">
                {product.primaryCamera} (principal) / {product.secondaryCamera} (frontal)
              </span>
            </div>
          }

          {product.dimentions && 
            <div className="list-group-item d-flex px-0">
              <span className="fw-semibold text-muted" style={{ minWidth: '140px' }}>Dimensiones:</span>
              <span className="flex-grow-1">{product.dimentions}</span>
            </div>
          }

          {product.weight &&
            <div className="list-group-item d-flex px-0">
              <span className="fw-semibold text-muted" style={{ minWidth: '140px' }}>Peso:</span>
              <span className="flex-grow-1">{product.weight}g</span>
            </div>
          }
        </div>
      </div>
    </div>
  )
}

ProductDescription.propTypes = {
  product: PropTypes.shape({
    brand: PropTypes.string.isRequired,
    model: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    cpu: PropTypes.string.isRequired,
    ram: PropTypes.string.isRequired,
    os: PropTypes.string.isRequired,
    displayResolution: PropTypes.string.isRequired,
    battery: PropTypes.string.isRequired,
    primaryCamera: PropTypes.string,
    secondaryCamera: PropTypes.string,
    dimentions: PropTypes.string,
    weight: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  }).isRequired,
};
