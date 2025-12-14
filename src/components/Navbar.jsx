import { Link, NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">
        <img src="https://scontent.fpei1-1.fna.fbcdn.net/v/t39.30808-6/298907883_468389418632964_997022997694831654_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeEsnsOqnr-iXIqMuuxT6MGmDqYXTZ60on0OphdNnrSifdFo52aPya-P-rZqXARQ3xw&_nc_ohc=RVCTQesD7V0Q7kNvwFeqicd&_nc_oc=AdmK0TPwIonqVvgsGy8rXRdPLnmy4Ul-RByu6t6ok36OyGUgCQMUy2lYYTYa2IWZYeT7eeU5IVxXIJVntyG-_OBq&_nc_zt=23&_nc_ht=scontent.fpei1-1.fna&_nc_gid=_GNFdkUG6uCVOatrye4ppg&oh=00_AfR9IV7fGFXD_35mVYOnVc7l5Ns2IOhab7Wg0KECSxI-5Q&oe=688456E1"
          width="50" height="50"
          className='rounded-circle' alt="Logo Estilo Moi" />
        Estilo Moi
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-label="Abrir menú de navegación">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">Inicio</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/productos">Productos</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/carrito">
                <i className="fas fa-shopping-cart"></i> Carrito
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/checkout">Checkout</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/contacto">Contacto</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
