import { useEffect, useState } from "react";
import "../styles/navbar.css";
import logo from "../assets/logo-prueba.png";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    const handleResize = () => {
      if (window.innerWidth > 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (menuOpen && window.innerWidth <= 768) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header
        className={`navbar ${scrolled ? "navbar--scrolled" : ""} ${
          menuOpen ? "navbar--menu-open" : ""
        }`}
      >
        <div className="navbar__content container">
          <a href="#inicio" className="navbar__logo" onClick={handleLinkClick}>
            <img src={logo} alt="Logo CIFO Interiorismo" />
          </a>

          <button
            className={`navbar__toggle ${menuOpen ? "is-active" : ""}`}
            type="button"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <nav className="navbar__nav">
            <a href="#inicio" onClick={handleLinkClick}>
              Inicio
            </a>
            <a href="#sobre-mi" onClick={handleLinkClick}>
              Sobre mí
            </a>
            <a href="#proyectos" onClick={handleLinkClick}>
              Proyectos
            </a>
            <a href="#contacto" onClick={handleLinkClick}>
              Contacto
            </a>
          </nav>
        </div>
      </header>

      <div
        className={`navbar__backdrop ${menuOpen ? "is-visible" : ""}`}
        onClick={() => setMenuOpen(false)}
      ></div>
    </>
  );
}

export default Navbar;