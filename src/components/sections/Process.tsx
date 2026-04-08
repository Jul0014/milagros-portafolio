import { useEffect } from "react";
import "../../styles/process.css";

function Process() {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal-block");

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
        threshold: 0.12,
        rootMargin: "0px 0px -8% 0px",
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <section className="process">
      <div className="process__container container">
        <div className="process__header reveal-block reveal-header">
          <h2 className="process__title">CÓMO TRABAJAMOS</h2>
          <p className="process__intro">
            Nuestro enfoque es transformar cada proyecto en una experiencia integral,
            donde cada etapa suma valor y autenticidad. Desde la idea inicial hasta
            el resultado final, aplicamos una metodología que asegura calidad y
            coherencia en cada detalle.
          </p>
        </div>

        <div className="process__grid">
          <div className="process__item reveal-block">
            <span className="process__number">01</span>
            <h3 className="process__item-title">CONCEPTO</h3>
            <p>
              Cada espacio nace de una idea única. Interpretamos la esencia del
              cliente para construir propuestas con identidad y propósito.
            </p>
          </div>

          <div className="process__item reveal-block">
            <span className="process__number">02</span>
            <h3 className="process__item-title">DISEÑO</h3>
            <p>
              Convertimos ideas en soluciones concretas, equilibrando estética,
              funcionalidad y técnica para crear espacios coherentes.
            </p>
          </div>

          <div className="process__item reveal-block">
            <span className="process__number">03</span>
            <h3 className="process__item-title">DESARROLLO</h3>
            <p>
              Ejecutamos cada proyecto con precisión, supervisando cada detalle
              para garantizar un resultado fiel al diseño.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Process;