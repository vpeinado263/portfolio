import React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const ProjectData = [
  {
    category: "Proyectos con React y Next.js",
    icon: "⚛️",
    description: "Aplicaciones modernas con componentes dinámicos y routing",
    technologies: ["React", "Next.js", "CSS Modules"],
    projects: [
      {
        title: "Ulceras - Guía Médica",
        description: "Información sobre tipos de úlceras y tratamientos",
        link: "https://3ra-tarea-react-next-js.vercel.app/",
        tech: ["Next.js", "CSS Modules"],
      },
      {
        title: "Inventario Hospitalario",
        description: "Sistema básico de gestión de inventario",
        link: "https://8va-tarea-react-next-js.vercel.app/",
        tech: ["React", "Hooks"],
      },
      {
        title: "Emulador de bomba de infusión",
        description:
          "Proyecto educativo para el uso de una bomba de infusión de medicamentos",
        link: "https://emulador-bomba-infusion-frontend.vercel.app/",
        tech: ["React", "Next.js"],
      },
    ],
  },
];

const Insights = () => {
  const [expandedProject, setExpandedProject] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section
      id="insights"
      className="mx-auto min-h-screen w-full max-w-7xl px-4 py-10 md:px-8 md:py-16 lg:px-12 lg:py-20"
    >
      <motion.h1
        className="
          text-gradient-cosmic mb-10 text-center font-second text-3xl
          font-bold md:mb-14 md:text-4xl lg:text-5xl
        "
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Proyectos Destacados
      </motion.h1>

      <motion.div
        className="grid grid-cols-1 items-start gap-8 md:gap-10 lg:grid-cols-2 lg:gap-12"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {ProjectData.map((category, catIndex) => (
          <motion.div
            key={catIndex}
            className="
              glass-panel h-fit rounded-2xl p-6 shadow-[0_30px_80px_-55px_rgba(29,78,216,0.8)]
              md:p-8
            "
            variants={itemVariants}
          >
            {/* Header de categoría */}
            <div className="mb-4 flex items-center gap-4">
              <span className="text-3xl md:text-4xl" aria-hidden="true">
                {category.icon}
              </span>
              <h2 className="font-first text-xl text-gray-800 dark:text-gray-200 md:text-2xl">
                {category.category}
              </h2>
            </div>

            {/* Descripción */}
            <p className="mb-6 text-base leading-relaxed text-gray-500 dark:text-gray-400 md:text-lg">
              {category.description}
            </p>

            {/* Tecnologías de la categoría */}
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

            {/* Lista de proyectos */}
            <div className="flex flex-col gap-3">
              {category.projects.map((project, projIndex) => {
                const projectId = `${catIndex}-${projIndex}`;
                const isExpanded = expandedProject === projectId;
                const buttonId = `project-trigger-${projectId}`;
                const panelId = `project-panel-${projectId}`;

                return (
                  <motion.div
                    key={projIndex}
                    className={`
                      rounded-xl border bg-white/50 transition-all duration-300
                      backdrop-blur dark:bg-white/5
                      ${
                        isExpanded
                          ? "border-cosmic-cobalt dark:border-cosmic-gold"
                          : "border-transparent hover:border-cosmic-cobalt/70 dark:hover:border-cosmic-gold/60"
                      }
                    `}
                    whileHover={{ scale: 1.01 }}
                  >
                    <button
                      type="button"
                      id={buttonId}
                      onClick={() =>
                        setExpandedProject(isExpanded ? null : projectId)
                      }
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      className="
                        w-full cursor-pointer rounded-xl p-4 text-left
                        transition-colors duration-200 hover:bg-cosmic-cobalt/5
                        focus-visible:outline-2 focus-visible:outline-offset-2
                        focus-visible:outline-cosmic-cobalt dark:focus-visible:outline-cosmic-gold dark:hover:bg-white/5
                      "
                    >
                      {/* Header del proyecto */}
                      <span className="mb-2 flex items-center justify-between gap-3">
                        <span className="text-base font-semibold text-gray-800 dark:text-gray-200 md:text-lg">
                          {project.title}
                        </span>
                        <span
                          className="text-xl font-bold text-cosmic-cobalt dark:text-cosmic-gold md:text-2xl"
                          aria-hidden="true"
                        >
                          {isExpanded ? "−" : "+"}
                        </span>
                      </span>

                      {/* Descripción del proyecto */}
                      <span className="block text-sm text-gray-500 dark:text-gray-400 md:text-base">
                        {project.description}
                      </span>
                    </button>

                    {/* Detalles expandidos */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-cosmic-cobalt/15 px-4 pt-4 pb-4 dark:border-white/10">
                            {/* Tecnologías del proyecto */}
                            <div className="mb-4 flex flex-wrap gap-2">
                              {project.tech.map((tech, i) => (
                                <span
                                  key={i}
                                  className="
                                    rounded-lg bg-linear-to-r from-cosmic-cobalt
                                    to-cosmic-emerald-deep px-2 py-1 text-xs text-white
                                  "
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>

                            {/* Link al proyecto */}
                            <Link
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="
                                inline-flex items-center font-medium text-cosmic-cobalt
                                transition-all duration-200 hover:translate-x-1
                                hover:text-cosmic-ember focus-visible:outline-2
                                focus-visible:outline-offset-2
                                focus-visible:outline-cosmic-cobalt dark:focus-visible:outline-cosmic-gold
                                dark:text-cosmic-emerald-light
                                dark:hover:text-cosmic-gold
                              "
                            >
                              Ver proyecto →
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Insights;
