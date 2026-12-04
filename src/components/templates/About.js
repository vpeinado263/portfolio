import React from "react";
import { motion } from "framer-motion";

const About = ({
  title = "Sobre mí",
  paragraphs = [],
  showEllipsis = false,
}) => {
  const defaultParagraphs = [
    "Este portfolio muestra proyectos y herramientas orientadas a la organización de información y mejora de procesos mediante tecnología. Profesional con formación en Enfermería y orientación hacia el desarrollo de software. Cuento con formación en Desarrollo Web Full Stack y experiencia en proyectos propios utilizando JavaScript, React, Next.js, Node.js, MongoDB y PostgreSQL. He complementado mi formación con capacitaciones en desarrollo de software, tecnologías biomédicas y análisis de bases de datos. Me interesa el desarrollo de aplicaciones web, la resolución de problemas mediante programación y la creación de soluciones tecnológicas. Busco incorporarme a equipos de desarrollo y continuar creciendo profesionalmente dentro del sector IT. ",
  ];

  const contentParagraphs =
    paragraphs.length > 0
      ? paragraphs
      : defaultParagraphs.map((p, index) =>
          showEllipsis && index === defaultParagraphs.length - 1
            ? p + " ..."
            : p,
        );

  return (
    <motion.section
      id="about"
      className="mx-auto w-full max-w-7xl px-4 py-10 md:px-8 md:py-12 lg:px-12 lg:py-16"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h1
        className="
          text-gradient-cosmic relative mb-8 inline-block font-second text-3xl
          font-bold after:absolute after:bottom-0 after:left-0 after:h-1
          after:w-1/2 after:rounded after:bg-linear-to-r
          after:from-cosmic-cobalt after:via-cosmic-ember after:to-cosmic-emerald
          after:content-[''] after:shadow-[0_0_16px_rgba(249,115,22,0.45)]
          md:text-4xl lg:text-5xl
        "
      >
        {title}
      </h1>

      <div className="max-w-3xl space-y-4 md:space-y-6">
        {contentParagraphs.map((paragraph, index) => (
          <motion.p
            key={index}
            className="
              text-base leading-relaxed text-gray-700 transition-colors duration-300
              hover:text-gray-900 dark:text-gray-300 dark:hover:text-white
              md:text-lg lg:text-xl
            "
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            {paragraph}
          </motion.p>
        ))}
      </div>
    </motion.section>
  );
};

export default About;
