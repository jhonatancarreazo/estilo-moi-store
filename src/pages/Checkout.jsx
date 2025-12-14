import { useCart } from '../context/CartContext';
import { useState } from 'react';
import { Helmet } from "react-helmet";
<Helmet>
  <title>Checkout| Estilo Moi</title>
  <meta name="description" content="Tienda online. Explora nuestra colección destacada." />
</Helmet>

function Checkout() {
  const { cartItems, clearCart } = useCart();
  const [form, setForm] = useState({
    nombre: '',
    direccion: '',
    telefono: ''
  });

  const handleChange = (e) => {
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const enviarPedidoPorWhatsApp = () => {
    const mensaje = `
💅 *Nuevo pedido desde Estilo Moi* 💅
👤 Nombre: ${form.nombre}
📍 Dirección: ${form.direccion}
📱 Teléfono: ${form.telefono}

🛒 Productos:
${cartItems.map(p => `• ${p.title} x${p.quantity} - $${p.price * p.quantity}`).join('\n')}

💰 Total: $${cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0).toLocaleString()}
    `;

    const url = `https://wa.me/573004303472?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
    clearCart();
  };

  return (
    <div>
      <h2 className="mb-4">Finalizar compra</h2>
      <form onSubmit={(e) => { e.preventDefault(); enviarPedidoPorWhatsApp(); }}>
        <div className="mb-3">
          <label className="form-label">Nombre completo</label>
          <input type="text" className="form-control" name="nombre" required value={form.nombre} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label className="form-label">Dirección</label>
          <input type="text" className="form-control" name="direccion" required value={form.direccion} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label className="form-label">Teléfono</label>
          <input type="tel" className="form-control" name="telefono" required value={form.telefono} onChange={handleChange} />
        </div>
        <button type="submit" className="btn btn-success">
          <i className="fab fa-whatsapp me-2"></i> Enviar pedido por WhatsApp
        </button>
      </form>
    </div>
  );
}

export default Checkout;
