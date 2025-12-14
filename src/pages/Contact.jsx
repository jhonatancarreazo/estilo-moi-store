import React, { useState } from 'react';
import Swal from 'sweetalert2';
import { Helmet } from "react-helmet";

<Helmet>
  <title>Contacto | Estilo Moi</title>
  <meta name="description" content="Tienda online. Explora nuestra colección destacada." />
</Helmet>

const Contact = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validación básica
    if (!form.name || !form.email || !form.message) {
      Swal.fire('Todos los campos son obligatorios', '', 'warning');
      return;
    }

    // Simulación de envío
    Swal.fire('Mensaje enviado', 'Gracias por contactarnos', 'success');

    // Limpiar formulario
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">Contáctanos</h2>
      <form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: 600 }}>
        <div className="mb-3">
          <label className="form-label">
            <i className="fas fa-user me-2"></i>Nombre
          </label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Tu nombre"
          />
        </div>
        <div className="mb-3">
          <label className="form-label">
            <i className="fas fa-envelope me-2"></i>Email
          </label>
          <input
            type="email"
            className="form-control"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="tucorreo@example.com"
          />
        </div>
        <div className="mb-3">
          <label className="form-label">
            <i className="fas fa-comment me-2"></i>Mensaje
          </label>
          <textarea
            className="form-control"
            name="message"
            rows="4"
            value={form.message}
            onChange={handleChange}
            placeholder="Escribe tu mensaje..."
          ></textarea>
        </div>
        <div className="text-center">
          <button className="btn btn-dark px-4" type="submit">
            Enviar
          </button>
        </div>
      </form>
    </div>
  );
};

export default Contact;
