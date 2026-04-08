import { useEffect } from "react";
import "../../styles/contact.css";

function Contact() {
  useEffect(() => {
    const elements = document.querySelectorAll(".contact-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          } else {
            entry.target.classList.remove("is-visible");
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: "0px 0px -8% 0px",
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <section id="contacto" className="contact">
      <div className="contact__container container">
        <div className="contact__header contact-reveal contact-reveal--header">
          <p className="contact__eyebrow">CONTACTO</p>
          <h2 className="contact__title">Hablemos de tu próximo proyecto</h2>
          <p className="contact__intro">
            Si tienes una idea, una consulta o deseas desarrollar un proyecto
            arquitectónico, estaré encantada de escucharte y acompañarte en el
            proceso.
          </p>
        </div>

        <div className="contact__content">
          <div className="contact__info contact-reveal contact-reveal--info">
            <div className="contact__info-block">
              <h3 className="contact__info-title">Información</h3>
              <p className="contact__info-text">
                Puedes escribirme directamente o completar el formulario. Me
                pondré en contacto contigo a la brevedad.
              </p>
            </div>

            <div className="contact__info-block">
              <span className="contact__label">Correo</span>
              <a href="mailto:milagros@email.com" className="contact__link">
                milagros@email.com
              </a>
            </div>

            <div className="contact__info-block">
              <span className="contact__label">WhatsApp</span>
              <a
                href="https://wa.me/51999999999"
                target="_blank"
                rel="noreferrer"
                className="contact__link"
              >
                +51 999 999 999
              </a>
            </div>

            <div className="contact__info-block">
              <span className="contact__label">Ubicación</span>
              <p className="contact__info-text">Arequipa, Perú</p>
            </div>
          </div>

          <form className="contact__form contact-reveal contact-reveal--form">
            <div className="contact__field">
              <label htmlFor="name" className="contact__field-label">
                Nombre
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="contact__input"
                placeholder="Tu nombre"
              />
            </div>

            <div className="contact__field">
              <label htmlFor="email" className="contact__field-label">
                Correo electrónico
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="contact__input"
                placeholder="tucorreo@email.com"
              />
            </div>

            <div className="contact__field">
              <label htmlFor="subject" className="contact__field-label">
                Asunto
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                className="contact__input"
                placeholder="Consulta sobre proyecto"
              />
            </div>

            <div className="contact__field">
              <label htmlFor="message" className="contact__field-label">
                Mensaje
              </label>
              <textarea
                id="message"
                name="message"
                className="contact__textarea"
                placeholder="Cuéntame un poco sobre tu proyecto..."
                rows={6}
              ></textarea>
            </div>

            <button type="submit" className="contact__button">
              Enviar mensaje
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;