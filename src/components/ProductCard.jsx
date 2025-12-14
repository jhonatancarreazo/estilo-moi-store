import Swal from 'sweetalert2';
import { useCart } from '../context/CartContext';

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
    Swal.fire({
      icon: 'success',
      title: '¡Producto agregado!',
      text: `${product.title} fue agregado al carrito.`,
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 1500,
      timerProgressBar: true,
    });
  };


  return (
    <div className="card h-100 shadow-sm">
      <img src={product.image} className="card-img-top" alt={product.title} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{product.title}</h5>
        <p className="card-text text-muted">{product.description}</p>
        <h6 className="mt-auto text-end mb-3">${product.price.toLocaleString()}</h6>
        <button className="btn btn-primary w-100" onClick={handleAddToCart}>
          <i className="fas fa-cart-plus me-2"></i> Agregar al carrito
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
