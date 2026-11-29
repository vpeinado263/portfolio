import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaExternalLinkAlt,
} from "react-icons/fa";

const projectsData = [
  {
    category: "Mis comienzos con HTML",
    icon: <FaHtml5 />,
    color: "#e36226",
    description:
      "Proyectos simples que me ayudaron a entender la estructura básica de las páginas web y la semántica de HTML.",
    technologies: ["HTML5", "Semántica"],
    projects: [
      {
        title: "Gamer Master Kanives - Versión 1",
        description: "Primera maquetación de sitio web para gamers",
        link: "https://tarea-1-clase-html.vercel.app/",
        github: "#",
      },
      {
        title: "Gamer Master Kanives - Versión 2",
        description: "Mejora de estructura y contenido",
        link: "https://tarea-2-clase-html.vercel.app/",
      },
    ],
  },
  {
    category: "Explorando CSS",
    icon: <FaCss3Alt />,
    color: "#1572b6",
    description:
      "Aprendí sobre estilos, diseño responsivo, y cómo dar vida a las interfaces.",
    technologies: ["CSS3", "Flexbox", "Grid", "Responsive"],
    projects: [
      {
        title: "Gamer Master - Con Estilos",
        description: "Aplicando estilos básicos",
        link: "https://tarea-3-clase-css.vercel.app/",
      },
      {
        title: "Gamer Master - Layouts",
        description: "Explorando Flexbox y Grid",
        link: "https://tarea-4-clase-css.vercel.app/",
      },
      {
        title: "Tarjetas Interactivas - v1",
        description: "Primer versión de tarjetas con hover",
        link: "https://tarea-5-clase-css.vercel.app/",
      },
      {
        title: "Tarjetas Interactivas - v2",
        description: "Mejora de animaciones",
        link: "https://tarea-6-clase-css.vercel.app/",
      },
      {
        title: "Gamer Master - Diseño Final",
        description: "Versión responsive completa",
        link: "https://tarea-7-clase-css.vercel.app/",
      },
    ],
  },
  {
    category: "JavaScript Vanilla",
    icon: <FaJsSquare />,
    color: "#efd81d",
    description:
      "Desarrollé habilidades de programación, manejo de APIs y lógica en proyectos interactivos.",
    technologies: ["JavaScript", "APIs", "DOM", "Fetch"],
    projects: [
      {
        title: "Conversor de Peso Argentino",
        description: "Conversor de divisas con tasas actualizadas",
        link: "https://peso-argentino.vercel.app/",
      },
      {
        title: "Explorando Países",
        description: "API REST Countries - Información mundial",
        link: "https://consumiendo-api-rest-contries.vercel.app/",
      },
      {
        title: "Elocuent JavaScript",
        description: "Portada interactiva del libro",
        link: "https://consumiendo-api-rest-contries-yhyq.vercel.app/",
      },
      {
        title: "Herramientas de Cálculo",
        description: "Utilidades matemáticas y conversiones",
        link: "https://herramientas-de-precisi-n.vercel.app/",
      },
      {
        title: "Notas Interactivas",
        description: "CRUD de notas con localStorage",
        link: "https://notas-interactivas.vercel.app/",
      },
      {
        title: "API NASA",
        description: "Astronomy Picture of the Day",
        link: "https://nasa-api-wheat.vercel.app/",
      },
    ],
  },
  {
    category: "React & Next.js",
    icon: <FaReact />,
    color: "#149eca",
    description:
      "Implementé componentes dinámicos, manejo de rutas y despliegues modernos.",
    technologies: ["React", "Next.js", "Hooks", "Context"],
    projects: [
      {
        title: "Figuritas App",
        description: "Colección de figuritas con React",
        link: "https://2da-tarea-react-next-js.vercel.app/",
      },
      {
        title: "Relojes Mundiales",
        description: "Zonas horarias interactivas",
        link: "https://4ta-tarea-react-next-js.vercel.app/",
      },
      {
        title: "Theme Switcher",
        description: "Modo claro/oscuro con Context",
        link: "https://5ta-tarea-react-next-js.vercel.app/",
      },
      {
        title: "Shopping Cart",
        description: "Carrito de compras con estado global",
        link: "https://shopping-cart-jade-two.vercel.app/",
      },
      {
        title: "Breaking Bad API",
        description: "Personajes y citas de la serie",
        link: "https://7ma-tarea-react-next-js.vercel.app/",
      },
      {
        title: "Infinito JG",
        description: "Scroll infinito con imágenes",
        link: "https://infinito-jg.vercel.app/",
      },
    ],
  },
];

const Projects = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.section
      id="projects"
      className="mx-auto min-h-screen w-full max-w-7xl px-4 py-10 md:px-8 md:py-16 lg:px-12 lg:py-20"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <motion.h1
        className="
          mb-10 text-center font-second text-3xl text-gray-900
          dark:text-gray-100 md:mb-14 md:text-4xl lg:text-5xl
        "
        variants={itemVariants}
      >
        Mi Trayectoria de Aprendizaje
      </motion.h1>

      {projectsData.map((category, catIndex) => (
        <motion.div
          key={catIndex}
          className="
            mb-10 rounded-2xl border-2 bg-white p-6 transition-colors
            duration-300 dark:bg-gray-900 md:mb-14 md:p-8 lg:p-10
          "
          variants={itemVariants}
          style={{ borderColor: category.color }}
        >
          {/* Header de categoría */}
          <div className="mb-4 flex items-center gap-4">
            <div
              className="text-3xl leading-none md:text-4xl"
              style={{ color: category.color }}
              aria-hidden="true"
            >
              {category.icon}
            </div>
            <h2 className="font-first text-xl text-gray-800 dark:text-gray-200 md:text-2xl">
              {category.category}
            </h2>
          </div>

          {/* Descripción */}
          <p className="mb-6 text-base leading-relaxed text-gray-500 dark:text-gray-400 md:text-lg">
            {category.description}
          </p>

          {/* Tecnologías */}
          <div className="mb-8 flex flex-wrap gap-2">
            {category.technologies.map((tech, i) => (
              <span
                key={i}
                className="
                  rounded-full bg-gray-200 px-3 py-1 font-third text-sm
                  text-gray-700 dark:bg-gray-800 dark:text-gray-300
                "
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Grid de proyectos */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3 lg:gap-6">
            {category.projects.map((project, projIndex) => (
              <motion.div
                key={projIndex}
                className="
                  overflow-hidden rounded-xl border border-gray-200 bg-gray-50
                  transition-all duration-300 hover:border-blue-500 hover:shadow-lg
                  dark:border-gray-700 dark:bg-gray-800 dark:hover:border-blue-400
                "
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Link
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    group block p-5 text-inherit no-underline
                    focus-visible:outline-2 focus-visible:outline-offset-2
                    focus-visible:outline-blue-500
                  "
                >
                  {/* Icono del proyecto */}
                  <div
                    className="mb-3 text-2xl"
                    style={{ color: category.color }}
                    aria-hidden="true"
                  >
                    {category.icon}
                  </div>

                  {/* Título */}
                  <h3 className="mb-2 text-base font-semibold text-gray-800 dark:text-gray-200 md:text-lg">
                    {project.title}
                  </h3>

                  {/* Descripción */}
                  <p className="mb-4 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                    {project.description}
                  </p>

                  {/* Link text con icono */}
                  <span
                    className="
                      inline-flex items-center gap-2 text-sm font-medium
                      text-blue-500 transition-all duration-200
                      group-hover:gap-3 dark:text-blue-400
                    "
                  >
                    Ver proyecto
                    <FaExternalLinkAlt className="text-xs" aria-hidden="true" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      ))}
    </motion.section>
  );
};

export default Projects;
