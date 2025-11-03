import PropTypes from 'prop-types';

export function Search({ value, onChange, placeholder = "Buscar por marca o modelo..." }) {
  return (
    <div className="position-relative" style={{ maxWidth: '600px' }}>
      <input
        type="text"
        className="form-control form-control-lg"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      {value && (
        <button 
          className="btn btn-sm btn-light position-absolute top-50 end-0 translate-middle-y me-2 rounded-circle"
          onClick={() => onChange('')}
          aria-label="Limpiar búsqueda"
          style={{ width: '32px', height: '32px' }}
        >
          ✕
        </button>
      )}
    </div>
  )
}

Search.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
};