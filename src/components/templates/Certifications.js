import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const CertificationsData = [
  {
    category: "Enfermero Profesional",
    institution: "IDICSA",
    projects: [
      {
        title: "Enfermero Profesional",
        link: "https://drive.google.com/file/d/1GFlih2E9Xx7TDBIcQhP3e5DlBvQ3DQPC/view?usp=drive_link",
        date: "2019",
      },
    ],
  },
  {
    category: "Diplomatura en Desarrollo Web Full Stack",
    institution: "Academia Numen",
    projects: [
      {
        title: "Desarrollo Web Full Stack",
        link: "https://drive.google.com/file/d/1_kE4Qzre6YaR3OJN9dmdzK-6QdLyAcUJ/view",
        date: "2024",
      },
    ],
  },
  {
    category: "Formación Complementaria",
    institution: "IPAP - Instituto Provincial de Administración Pública",
    projects: [
      {
        title: "Ley 9003. Agilidad en la Gestión",
        link: "https://drive.google.com/file/d/16s4Iyue2CgE6s4g395XS5qMM56WwtZh7/view",
      },
      {
        title: "Educación Financiera y Finanzas Personales",
        link: "https://drive.google.com/file/d/14PG1qQg321lY_h4xiQ0G5aMcEPZGfD9c/view",
      },
      {
        title: "Planilla de Cálculo Avanzado",
        link: "https://drive.google.com/file/d/1oC1z8JyFqBHzI5g08Ab6ClPVD6LAeCdZ/view",
      },
    ],
  },
];

const Certifications = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section
      id="certifications"
      className="mx-auto min-h-screen w-full max-w-7xl px-4 py-10 md:px-8 md:py-12 lg:px-12 lg:py-16"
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
        Certificaciones
      </motion.h1>

      <motion.div
        className="
          grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8
          lg:grid-cols-[repeat(auto-fill,minmax(300px,1fr))]
        "
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {CertificationsData.map((category, index) => (
          <motion.article
            key={index}
            className="
              glass-panel flex flex-col rounded-xl p-6 transition-all
              duration-300 hover:border-cosmic-cobalt/60
              hover:shadow-[0_20px_60px_-30px_rgba(29,78,216,0.7)]
              dark:hover:border-cosmic-gold/50 md:p-8
            "
            variants={itemVariants}
            whileHover={{ y: -5 }}
          >
            {/* Header de la categoría */}
            <div className="mb-3">
              <h2 className="font-first text-xl text-gray-800 dark:text-gray-200 md:text-2xl">
                {category.category}
              </h2>
            </div>

            {/* Institución */}
            <p className="mb-4 text-base leading-relaxed text-gray-500 dark:text-gray-400">
              {category.institution}
            </p>

            {/* Lista de certificaciones */}
            <ul className="m-0 list-none p-0">
              {category.projects.map((project, idx) => (
                <li key={idx} className="mb-2 last:mb-0">
                  <Link
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      group -mx-2 flex items-center justify-between rounded-md
                      px-2 py-1.5 text-cosmic-cobalt transition-all duration-200
                      hover:translate-x-1 hover:bg-cosmic-cobalt/5
                      hover:text-cosmic-ember focus-visible:outline-2
                      focus-visible:outline-offset-2 focus-visible:outline-cosmic-cobalt dark:focus-visible:outline-cosmic-gold
                      dark:text-cosmic-emerald-light dark:hover:bg-white/5
                      dark:hover:text-cosmic-gold
                    "
                  >
                    <span className="flex-1 text-sm md:text-base">
                      {project.title}
                    </span>

                    {project.date && (
                      <span className="mr-2 shrink-0 text-xs text-gray-400 dark:text-gray-500">
                        {project.date}
                      </span>
                    )}

                    <svg
                      className="
                        h-4 w-4 shrink-0 opacity-0 transition-opacity duration-200
                        group-hover:opacity-100 group-focus-visible:opacity-100
                      "
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="M7 17L17 7M17 7H8M17 7V16" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
};

export default Certifications;
