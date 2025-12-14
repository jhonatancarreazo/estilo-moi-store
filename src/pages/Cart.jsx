
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import Swal from 'sweetalert2';
import { Link } from 'react-router-dom';
import { Helmet } from "react-helmet";

<Helmet>
  <title>Carrito | Estilo Moi</title>
  <meta name="description" content="Tienda online. Explora nuestra colección destacada." />
</Helmet>

const Cart = () => {
  const { cartItems, removeFromCart, clearCart } = useContext(CartContext);

  const handleRemove = (id) => {
    Swal.fire({
      title: '¿Eliminar producto?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {
        removeFromCart(id);
        Swal.fire('Eliminado', 'Producto eliminado del carrito', 'success');
      }
    });
  };

  const handleClear = () => {
    Swal.fire({
      title: '¿Vaciar carrito?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, vaciar',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {
        clearCart();
        Swal.fire('Carrito vaciado', '', 'success');
      }
    });
  };

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div>
      
      {cartItems.length === 0 ? (
        <div className="container text-center py-5">
        <i className="fas fa-shopping-cart fa-5x text-muted mb-4"></i>
        <h2 className="mb-3">Tu carrito está vacío</h2>
        <p className="mb-4">¿No sabes qué elegir? ¡Explora nuestra colección!</p>
        <Link to="/productos" className="btn btn-dark btn-lg">
          Ir a la tienda
        </Link>
      </div>
      ) : (
        <>
          <table className="table table-bordered table-hover">
            <thead className="thead-dark">
              <tr>
                <th>Producto</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th>Subtotal</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>${item.price}</td>
                  <td>{item.quantity}</td>
                  <td>${item.price * item.quantity}</td>
                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleRemove(item.id)}
                    >
                      <i className="fas fa-trash-alt"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="d-flex justify-content-between align-items-center">
            <button className="btn btn-warning" onClick={handleClear}>
              Vaciar carrito
            </button>
            <h4>Total: ${total}</h4>
            <Link to="/checkout" className="btn btn-success">
              Finalizar compra
            </Link>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
