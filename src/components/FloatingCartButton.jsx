import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function FloatingCartButton() {
  const { cartItems } = useCart();
  const cantidadTotal = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Link to="/carrito"  aria-label="Ir al carrito" className="btn btn-warning position-fixed" style={{ bottom: '20px', right: '20px', zIndex: 1000 }}>
      <i className="fas fa-shopping-cart"></i>
      {cantidadTotal > 0 && <span className="badge bg-danger ms-2">{cantidadTotal}</span>}
    </Link>
  );
}

export default FloatingCartButton;
