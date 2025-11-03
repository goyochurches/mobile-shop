import PropTypes from 'prop-types';

export function CartIcon({ count = 0 }) {
  return (
    <div className="cart-icon" style={{ display: 'inline-flex', alignItems: 'center' }}>
      <span role="img" aria-label="Shopping Cart">🛒</span>
      <span className="cart-count" style={{ marginLeft: '5px' }}>
        {count}
      </span>
    </div>
  );
}

CartIcon.propTypes = {
  count: PropTypes.number
};

export default CartIcon;
