function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-auto">
      <div className="container text-center">
        <small className="d-block mb-2">
          &copy; {new Date().getFullYear()} Estilo Moi. Todos los derechos reservados.
        </small>
        <div>
          <a
            href="https://www.instagram.com/estilomoi/?hl=es"
            aria-label="Instagram de Estilo Moi"
            target="_blank"
            rel="noopener noreferrer"
            className="text-light me-3 fs-5"
          >
            <i className="fab fa-instagram"></i>
          </a>
          <a
            href="https://www.facebook.com/estilomoi?locale=es_LA"
            aria-label="Facebook de Estilo Moi"
            target="_blank"
            rel="noopener noreferrer"
            className="text-light fs-5"
          >
            <i className="fab fa-facebook"></i>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
