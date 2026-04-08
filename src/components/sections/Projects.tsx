import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import "../../styles/projects.css";
import { projects, type Project } from "../../data/projects";

function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const detailRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        activeProject &&
        detailRef.current &&
        !detailRef.current.contains(event.target as Node)
      ) {
        setActiveProject(null);
        setActiveImage(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [activeProject]);

  useEffect(() => {
    const elements = document.querySelectorAll(".projects-reveal");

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

  const handleOpenProject = (project: Project) => {
    setActiveProject(project);
    setActiveImage(project.coverImage);
  };

  const allImages = useMemo(() => {
    if (!activeProject) return [];
    return [activeProject.coverImage, ...activeProject.gallery];
  }, [activeProject]);

  const secondaryImages = useMemo(() => {
    if (!activeImage) return allImages;
    return allImages.filter((image) => image !== activeImage);
  }, [allImages, activeImage]);

  return (
    <section id="proyectos" className="projects">
      <div className="projects__container container">
        <div className="projects__header projects-reveal projects-reveal--header">
          <p className="projects__eyebrow">PROYECTOS</p>
          <h2 className="projects__title">Selección de trabajos</h2>
          <p className="projects__intro">
            Cada proyecto responde a una búsqueda particular de equilibrio entre
            funcionalidad, identidad y experiencia espacial.
          </p>
        </div>

        <LayoutGroup>
          <AnimatePresence mode="popLayout">
            {activeProject && activeImage && (
              <motion.div
                layout
                key={activeProject.id}
                className="projects__featured"
                ref={detailRef}
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{
                  layout: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                  y: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                }}
              >
                <button
                  type="button"
                  className="projects__close"
                  onClick={() => {
                    setActiveProject(null);
                    setActiveImage(null);
                  }}
                  aria-label="Cerrar proyecto"
                >
                  ×
                </button>

                <div className="projects__featured-grid">
                  <div className="projects__featured-image">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeImage}
                        src={activeImage}
                        alt={activeProject.title}
                        initial={{ opacity: 0, scale: 1.02 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.995 }}
                        transition={{
                          duration: 0.45,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    </AnimatePresence>
                  </div>

                  <motion.div
                    className="projects__featured-info"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div className="projects__meta">
                      <span>{activeProject.year}</span>
                      <span>{activeProject.category}</span>
                      <span>{activeProject.location}</span>
                    </div>

                    <h3 className="projects__featured-title">
                      {activeProject.title}
                    </h3>

                    <p className="projects__featured-summary">
                      {activeProject.summary}
                    </p>

                    <p className="projects__featured-description">
                      {activeProject.description}
                    </p>
                  </motion.div>

                  <motion.div
                    className="projects__featured-gallery"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.2,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div className="projects__gallery-track">
                      {secondaryImages.map((image, index) => (
                        <motion.button
                          type="button"
                          className="projects__gallery-item"
                          key={`${image}-${index}`}
                          onClick={() => setActiveImage(image)}
                          initial={{ opacity: 0, scale: 0.985 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{
                            duration: 0.45,
                            delay: 0.26 + index * 0.06,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          <img
                            src={image}
                            alt={`${activeProject.title} vista ${index + 2}`}
                          />
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="projects__grid projects-reveal projects-reveal--grid">
            {projects.map((project, index) => {
              const isActive = activeProject?.id === project.id;

              return (
                <motion.button
                  layout
                  key={project.id}
                  type="button"
                  className={`projects__card projects__card--${index + 1} ${
                    isActive ? "projects__card--active" : ""
                  }`}
                  onClick={() => handleOpenProject(project)}
                  transition={{
                    layout: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
                  }}
                >
                  <div className="projects__card-image">
                    <motion.img
                      layoutId={`project-image-${project.id}`}
                      src={project.coverImage}
                      alt={project.title}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>

                  <div className="projects__card-overlay">
                    <div className="projects__card-text">
                      <p className="projects__card-year">{project.year}</p>
                      <h3 className="projects__card-title">{project.title}</h3>
                      <p className="projects__card-category">
                        {project.category}
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </LayoutGroup>
      </div>
    </section>
  );
}

export default Projects;