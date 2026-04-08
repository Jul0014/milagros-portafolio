// import "../../styles/project-detail.css";

function ProjectDetail() {
  return (
    <section id="detalle-proyecto" className="section project-detail">
      <div className="section__inner">
        <p className="section__eyebrow">PROYECTO DESTACADO</p>
        <h2 className="section__title">Interiorismo para espacio residencial</h2>

        <div className="project-detail__content">
          <div className="project-detail__image"></div>

          <div className="project-detail__info">
            <p className="section__text">
              Este proyecto fue pensado para lograr un ambiente sereno, elegante
              y funcional, aprovechando la luz natural y una paleta de tonos
              suaves.
            </p>

            <ul className="project-detail__list">
              <li>Concepto: cálido y contemporáneo</li>
              <li>Área: sala y comedor</li>
              <li>Estilo: minimalista sofisticado</li>
              <li>Enfoque: confort, orden y amplitud visual</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProjectDetail;