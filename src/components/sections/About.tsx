import { useEffect } from "react";
import "../../styles/about.css";
import aboutImage from "../../assets/MilagrosV.jpg";

function About() {
  useEffect(() => {
    const elements = document.querySelectorAll(".about-reveal");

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
    <section id="sobre-mi" className="about">
      <div className="about__container container">
        <div className="about__header about-reveal about-reveal--header">
          <h2 className="about__title">SOBRE MÍ</h2>
          <p className="about__eyebrow">
            Diseño, criterio y sensibilidad espacial
          </p>
        </div>

        <div className="about__content">
          <div className="about__image-wrapper about-reveal about-reveal--image">
            <div className="about__image-box">
              <img
                src={aboutImage}
                alt="Milagros Valencia, arquitecta colegiada"
                className="about__image"
              />
              <div className="about__image-overlay"></div>
              <p className="about__image-caption">
                Milagros Valencia: Arquitecta colegiada
              </p>
            </div>
          </div>

          <div className="about__text about-reveal about-reveal--text">
            <p className="about__quote-mark">“</p>

            <p className="about__paragraph">
              Soy Milagros Valencia, arquitecta colegiada, y concibo cada
              proyecto como una oportunidad para crear espacios funcionales,
              sensibles y visualmente coherentes con la vida de quienes los
              habitan.
            </p>

            <p className="about__paragraph">
              Mi enfoque combina criterio técnico, atención al detalle y una
              búsqueda constante de equilibrio entre estética, materialidad y
              confort. Me interesa desarrollar propuestas que no solo respondan
              a necesidades prácticas, sino que también transmitan identidad y
              bienestar.
            </p>

            <p className="about__paragraph">
              A través de cada diseño busco interpretar el contexto, las
              costumbres y la esencia de cada cliente para transformar ideas en
              espacios auténticos, armónicos y duraderos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;