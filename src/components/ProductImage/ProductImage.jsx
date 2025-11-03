import PropTypes from 'prop-types';

export function ProductImage({ src, alt }) {
  return (
    <div className="bg-light rounded p-5" style={{ aspectRatio: '1' }}>
      <img 
        src={src} 
        alt={alt}
        className="img-fluid w-100 h-100"
        style={{ objectFit: 'contain' }}
      />
    </div>
  )
}

ProductImage.propTypes = {
  src: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
};