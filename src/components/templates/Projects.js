import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaCss3Alt,
  FaJsSquare,
  FaBootstrap,
  FaReact,
  FaExternalLinkAlt,
} from "react-icons/fa";
import { SiTypescript } from "react-icons/si";

const defaultProjectsData = [
  {
    category: "Explorando CSS",
    icon: <FaCss3Alt />,
    color: "#1572b6",
    description:
      "Aprendí sobre estilos, diseño responsivo, y cómo dar vida a las interfaces.",
    technologies: ["CSS3", "Flexbox", "Grid", "Responsive"],
    projects: [
      {
        title: "Gamer Master - Diseño Final",
        description: "Versión responsive completa",
        link: "https://gamer-master-knives.vercel.app/",
      },
    ],
  },
  {
    category: "Bootstrap",
    icon: <FaBootstrap />,
    color: "#7952b3",
    description:
      "Utilicé Bootstrap para construir interfaces responsivas con componentes reutilizables, grillas y utilidades de estilo.",
    technologies: ["Bootstrap", "Grid", "Responsive", "Componentes"],
    projects: [
      {
        title: "EnferDats - Landing Page",
        description:
          "Landing page responsiva para la gestión de datos de enfermería",
        link: "https://enfer-dats-bootstrap.vercel.app/",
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
        title: "Explorando Países",
        description: "API REST Countries - Información mundial",
        link: "https://consumiendo-api-rest-contries.vercel.app/",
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
        title: "Infinito JG",
        description: "Scroll infinito con imágenes",
        link: "https://infinito-jg.vercel.app/",
      },
    ],
  },
  {
    category: "Next.js & TypeScript",
    icon: <SiTypescript />,
    color: "#3178C6",
    description:
      "Experiencia narrativa interactiva de terror psicológico (inspirada en Silent Hill), síntesis de audio y efectos visuales generativos.",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "CSS3 Keyframes",
      "HTML5 Canvas",
      "Web Audio API",
    ],
    projects: [
      {
        title: "El Misterio de GNU Health",
        description: "Terror",
        link: "https://misterio-eight.vercel.app",
      },
    ],
  },
];

const Projects = ({ projectsData = defaultProjectsData }) => {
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
          text-gradient-cosmic mb-10 text-center font-second text-3xl
          font-bold md:mb-14 md:text-4xl lg:text-5xl
        "
        variants={itemVariants}
      >
        Mi Trayectoria de Aprendizaje
      </motion.h1>

      {projectsData.map((category, catIndex) => (
        <motion.div
          key={catIndex}
          className="
            mb-10 rounded-2xl border-2 bg-white/70 p-6 shadow-[0_30px_80px_-50px_rgba(29,78,216,0.6)]
            backdrop-blur-md transition-all duration-300
            hover:shadow-[0_30px_90px_-45px_rgba(29,78,216,0.8)]
            dark:bg-cosmic-ink/50 md:mb-14 md:p-8 lg:p-10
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
                  rounded-full bg-cosmic-cobalt/10 px-3 py-1 font-third text-sm
                  text-cosmic-navy dark:bg-white/10
                  dark:text-cosmic-emerald-light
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
                  overflow-hidden rounded-xl border border-white/60 bg-white/60
                  backdrop-blur transition-all duration-300
                  hover:border-cosmic-cobalt/70
                  hover:shadow-[0_18px_50px_-24px_rgba(29,78,216,0.75)]
                  dark:border-white/10 dark:bg-white/5
                  dark:hover:border-cosmic-gold/50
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
                    focus-visible:outline-cosmic-cobalt dark:focus-visible:outline-cosmic-gold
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
                      text-cosmic-cobalt transition-all duration-200
                      group-hover:gap-3 dark:text-cosmic-emerald-light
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
