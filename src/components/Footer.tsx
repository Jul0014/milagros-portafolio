import "../styles/footer.css";
import logo from "../assets/logo-prueba.png";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container container">
        <div className="footer__grid">
          <div className="footer__column footer__column--brand">
            <img
              src={logo}
              alt="Logo de Milagros Valencia"
              className="footer__logo"
            />
            <h3 className="footer__name">Milagros Valencia</h3>
            <p className="footer__description">Arquitecta colegiada</p>
          </div>

          <div className="footer__column">
            <h4 className="footer__heading">Navegación</h4>
            <nav className="footer__nav" aria-label="Navegación del pie de página">
              <a href="#inicio">Inicio</a>
              <a href="#sobre-mi">Sobre mí</a>
              <a href="#proyectos">Proyectos</a>
              <a href="#contacto">Contacto</a>
            </nav>
          </div>

          <div className="footer__column">
            <h4 className="footer__heading">Contacto</h4>
            <div className="footer__links">
              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
              <a
                href="https://wa.me/51999999999"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
              <a href="mailto:milagros@email.com">milagros@email.com</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;