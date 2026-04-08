import project1Cover from "../assets/Projects/Project1/cover.png"
import project1Img2 from "../assets/Projects/Project1/img2.png";
import project1Img3 from "../assets/Projects/Project1/img1.png";

import project2Cover from "../assets/Projects/Project2/cover.png";
import project2Img2 from "../assets/Projects/Project2/img1.png";
import project2Img3 from "../assets/Projects/Project2/img2.png";

import project3Cover from "../assets/Projects/Project3/cover.png";
import project3Img2 from "../assets/Projects/Project3/img1.png";
import project3Img3 from "../assets/Projects/Project3/img2.png";

import project4Cover from "../assets/Projects/Project4/cover.png";
import project4Img2 from "../assets/Projects/Project4/img1.png";
import project4Img3 from "../assets/Projects/Project4/img2.png";

import project5Cover from "../assets/Projects/Project5/cover.png";
import project5Img2 from "../assets/Projects/Project5/img1.png";
import project5Img3 from "../assets/Projects/Project5/img2.png";

import project6Cover from "../assets/Projects/Project6/cover.png";
import project6Img2 from "../assets/Projects/Project6/img1.png";
import project6Img3 from "../assets/Projects/Project6/img2.png";

export type Project = {
  id: string;
  title: string;
  year: string;
  category: string;
  location: string;
  coverImage: string;
  gallery: string[];
  summary: string;
  description: string;
};

export const projects: Project[] = [
  {
    id: "casa-luz",
    title: "Casa Luz",
    year: "2024",
    category: "Residencial",
    location: "Arequipa, Perú",
    coverImage: project1Cover,
    gallery: [project1Img2, project1Img3],
    summary: "Proyecto residencial con enfoque cálido, funcional y contemporáneo.",
    description:
      "Casa Luz es una propuesta residencial concebida para potenciar la iluminación natural, la amplitud espacial y la armonía entre materialidad y confort. El proyecto busca un equilibrio entre sobriedad formal, calidez y funcionalidad cotidiana.",
  },
  {
    id: "torre-urbana",
    title: "Torre Urbana",
    year: "2023",
    category: "Multifamiliar",
    location: "Lima, Perú",
    coverImage: project2Cover,
    gallery: [project2Img2, project2Img3],
    summary: "Edificio multifamiliar con diseño moderno y eficiente.",
    description:
      "Torre Urbana plantea una solución vertical para vivienda contemporánea, optimizando espacios y priorizando vistas, ventilación cruzada y áreas comunes de calidad.",
  },
  {
    id: "casa-andina",
    title: "Casa Andina",
    year: "2022",
    category: "Residencial",
    location: "Cusco, Perú",
    coverImage: project3Cover,
    gallery: [project3Img2, project3Img3],
    summary: "Vivienda inspirada en la arquitectura tradicional andina.",
    description:
      "Casa Andina integra materiales locales como piedra y madera, reinterpretando elementos tradicionales con un lenguaje contemporáneo adaptado al entorno.",
  },
  {
    id: "oficinas-nexus",
    title: "Oficinas Nexus",
    year: "2024",
    category: "Comercial",
    location: "Arequipa, Perú",
    coverImage: project4Cover,
    gallery: [project4Img2, project4Img3],
    summary: "Espacio corporativo flexible y tecnológico.",
    description:
      "Oficinas Nexus propone ambientes de trabajo dinámicos, con espacios colaborativos, iluminación natural y soluciones tecnológicas integradas.",
  },
  {
    id: "parque-central",
    title: "Parque Central",
    year: "2021",
    category: "Espacio Público",
    location: "Trujillo, Perú",
    coverImage: project5Cover,
    gallery: [project5Img2, project5Img3],
    summary: "Intervención urbana enfocada en la comunidad.",
    description:
      "Parque Central revitaliza el espacio público mediante áreas verdes, mobiliario urbano y zonas de encuentro para fomentar la interacción social.",
  },
  {
    id: "casa-brisa",
    title: "Casa Brisa",
    year: "2023",
    category: "Residencial",
    location: "Piura, Perú",
    coverImage: project6Cover,
    gallery: [project6Img2, project6Img3],
    summary: "Vivienda costera con enfoque bioclimático.",
    description:
      "Casa Brisa está diseñada para aprovechar la ventilación natural y protegerse del clima cálido, incorporando espacios abiertos y materiales ligeros.",
  },
];