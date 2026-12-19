import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import AutoHeight from "embla-carousel-auto-height";
import { FaAward, FaExternalLinkAlt } from "react-icons/fa";

const CertificationsData = [
  {
    category: "Enfermero Profesional",
    institution: "IDICSA",
    projects: [
      {
        title: "Enfermero Profesional",
        type: "Título profesional",
        link: "https://drive.google.com/file/d/1GFlih2E9Xx7TDBIcQhP3e5DlBvQ3DQPC/view",
        date: "2019",
        description:
          "Formación profesional en enfermería orientada al cuidado integral de la persona, la promoción de la salud y la prevención de enfermedades.",
        features: [
          "Cuidado integral de la persona",
          "Promoción de la salud",
          "Prevención de enfermedades",
          "Práctica profesional en enfermería",
        ],
      },
    ],
  },
  {
    category: "Diplomatura en Desarrollo Web Full Stack",
    institution: "Academia Numen",
    projects: [
      {
        title: "Desarrollo Web Full Stack",
        type: "Diplomatura",
        link: "https://drive.google.com/file/d/1_kE4Qzre6YaR3OJN9dmdzK-6QdLyAcUJ/view",
        date: "2024",
        description:
          "Formación integral en desarrollo web full stack, desde interfaces y diseño responsivo hasta programación del lado del servidor, APIs y gestión de bases de datos.",
        features: [
          "Desarrollo front-end",
          "Desarrollo back-end",
          "APIs y bases de datos",
          "Proyectos full stack",
        ],
      },
    ],
  },
  {
    category: "Formación Complementaria",
    institution: "IPAP - Instituto Provincial de Administración Pública",
    projects: [
      {
        title: "Analista de Bases de Datos",
        type: "Capacitación",
        link: "https://drive.google.com/file/d/1JpQjXFsBFqSP3BYivaRLdnCw8A9lrvnq/view",
        description:
          "Capacitación orientada al diseño, administración y análisis de bases de datos, con foco en el modelado y la gestión de la información.",
        features: [
          "Modelado de datos",
          "Diseño y administración de bases de datos",
          "Consultas y análisis de información",
          "Gestión de datos organizacionales",
        ],
      },
      {
        title: "Ley 9003. Agilidad en la Gestión",
        type: "Capacitación complementaria",
        link: "https://drive.google.com/file/d/16s4Iyue2CgE6s4g395XS5qMM56WwtZh7/view",
        description:
          "Formación complementaria sobre la Ley 9003 y la aplicación de prácticas ágiles para optimizar procesos de gestión y mejorar la calidad de los servicios.",
        features: [
          "Marco normativo Ley 9003",
          "Agilidad administrativa",
          "Optimización de procesos",
          "Gestión pública eficiente",
        ],
      },
    ],
  },
  {
    category:
      "Desarrollo de Software Aplicado a Sistemas de Gestión Hospitalaria y Tecnologías Biomédicas",
    institution:
      "Ministerio de Producción · Municipalidad de Las Heras · Hospital Universitario UNCuyo",
    projects: [
      {
        title:
          "Capacitación en Desarrollo de Software Aplicado a Sistemas de Gestión Hospitalaria y Tecnologías Biomédicas",
        type: "Capacitación",
        link: "https://drive.google.com/file/d/1dduwFPcrLKMdYJ6GSrGPgUBhgwcKgU3i/view",
        date: "13 ago 2026",
        description:
          "Capacitación presencial de 120 horas reloj orientada a aplicar el desarrollo de software a la gestión hospitalaria y a las tecnologías biomédicas.",
        features: [
          "Desarrollo de software aplicado a la salud",
          "Sistemas de gestión hospitalaria",
          "Tecnologías biomédicas",
          "120 horas reloj · Presencial",
        ],
      },
      {
        title:
          "Capacitación Nivel 2 en Desarrollo de Software Aplicado a Sistemas de Gestión Hospitalaria y Tecnologías Biomédicas",
        type: "Capacitación avanzada",
        link: "https://drive.google.com/file/d/1zEYkUNxtVYJfLCltkkXAPTzoqktQY9yk/view",
        date: "03 dic 2026",
        description:
          "Continuación avanzada de la capacitación, con 120 horas reloj presenciales para profundizar la aplicación de software en sistemas de salud.",
        features: [
          "Nivel avanzado de especialización",
          "Integración de software y gestión hospitalaria",
          "Tecnologías biomédicas aplicadas",
          "120 horas reloj · Presencial",
        ],
      },
      {
        title: "Distinción del Programa Pre Enlace Plus",
        type: "Distinción",
        link: "https://drive.google.com/file/d/1Qb7CBLytGzruSEryA900SEDCOY6ghh4u/view",
        date: "dic 2026",
        description:
          "Reconocimiento por la participación en la capacitación, en el marco de una instancia de aprendizaje y especialización orientada a la transformación digital en salud en la Provincia de Mendoza.",
        features: [
          "Transformación digital en salud",
          "Especialización aplicada a sistemas hospitalarios",
          "Programa Pre Enlace Plus",
        ],
      },
    ],
  },
  {
    category: "Soluciones Tecnológicas Aplicadas al Sistema de Salud",
    institution:
      "Universidad Nacional de Cuyo · Municipalidad de Las Heras · Hospital Universitario",
    projects: [
      {
        title:
          "Programa de Formación, Incubación y Desarrollo de Soluciones Tecnológicas Aplicadas al Sistema de Salud",
        type: "Programa formativo",
        link: "https://drive.google.com/file/d/16H4yY9AMP8qKVY34CT0zdVYACSrPbGj4/view",
        date: "03 dic 2026",
        description:
          "Certificado de participación y cumplimiento de las instancias formativas complementarias del programa, enfocadas en comunicación, inteligencia artificial y marca personal.",
        features: [
          "Oratoria",
          "Visión macro y micro de la inteligencia artificial",
          "Marca personal en LinkedIn",
        ],
      },
    ],
  },
];

const Certifications = () => {
  const prefersReducedMotion = useReducedMotion();
  const [autoHeightPlugins] = useState(() => [AutoHeight()]);
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      duration: prefersReducedMotion ? 0 : 25,
    },
    autoHeightPlugins,
  );
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState([]);

  useEffect(() => {
    if (!emblaApi) return undefined;

    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    const onReInit = () => {
      setScrollSnaps(emblaApi.scrollSnapList());
      onSelect();
    };

    setScrollSnaps(emblaApi.scrollSnapList());
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onReInit);

    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onReInit);
    };
  }, [emblaApi]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback(
    (index) => emblaApi?.scrollTo(index),
    [emblaApi],
  );

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollNext();
    }
  };

  const total = CertificationsData.length;
  const activeCategory = CertificationsData[selectedIndex]?.category;
  const arrowButtonClasses = `
    inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full
    border border-cosmic-cobalt/20 bg-white/70 text-cosmic-cobalt shadow-sm
    backdrop-blur transition-all duration-200 hover:-translate-y-0.5
    hover:border-cosmic-cobalt/60 hover:bg-white
    hover:shadow-[0_10px_30px_-18px_rgba(29,78,216,0.8)]
    focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cosmic-cobalt
    dark:border-cosmic-gold/25 dark:bg-cosmic-void/45 dark:text-cosmic-emerald-light
    dark:hover:border-cosmic-gold/60 dark:hover:bg-cosmic-cobalt/20
    dark:hover:text-cosmic-gold dark:focus-visible:outline-cosmic-gold
  `;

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
        Formación y certificaciones
      </motion.h1>

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Formación y certificaciones"
        className="mx-auto w-full max-w-3xl"
      >
        <span className="sr-only" aria-live="polite" aria-atomic="true">
          {activeCategory
            ? `Certificación ${selectedIndex + 1} de ${total}: ${activeCategory}`
            : ""}
        </span>

        <div className="mb-5 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={scrollPrev}
            aria-label="Certificación anterior"
            className={arrowButtonClasses}
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <div className="flex flex-col items-center gap-2">
            <div
              className="flex items-center gap-2"
              role="group"
              aria-label="Seleccionar categoría de certificación"
            >
              {scrollSnaps.map((_, index) => {
                const isActive = selectedIndex === index;
                const categoryName = CertificationsData[index]?.category;

                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => scrollTo(index)}
                    aria-label={`Ir a ${categoryName || `categoría ${index + 1}`}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`
                      h-2.5 rounded-full transition-all duration-300
                      focus-visible:outline-2 focus-visible:outline-offset-2
                      focus-visible:outline-cosmic-cobalt dark:focus-visible:outline-cosmic-gold
                      ${
                        isActive
                          ? "w-8 bg-linear-to-r from-cosmic-cobalt to-cosmic-emerald dark:from-cosmic-gold dark:to-cosmic-emerald-light"
                          : "w-2.5 bg-cosmic-cobalt/20 hover:bg-cosmic-cobalt/45 dark:bg-white/20 dark:hover:bg-white/40"
                      }
                    `}
                  />
                );
              })}
            </div>

            <span className="font-third text-[0.65rem] font-medium tracking-[0.28em] text-gray-500 dark:text-gray-400">
              {String(selectedIndex + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
          </div>

          <button
            type="button"
            onClick={scrollNext}
            aria-label="Certificación siguiente"
            className={arrowButtonClasses}
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </div>

        <div
          ref={emblaRef}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-label="Carrusel de certificaciones. Usá las flechas izquierda y derecha para navegar."
          className="
            overflow-hidden rounded-xl focus-visible:outline-2
            focus-visible:outline-offset-4 focus-visible:outline-cosmic-cobalt
            dark:focus-visible:outline-cosmic-gold
          "
        >
          <div className="flex touch-pan-y">
            {CertificationsData.map((category, index) => (
              <div
                key={index}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} de ${total}: ${category.category}`}
                className="min-w-0 flex-[0_0_100%]"
              >
                <article
                  className="
                    glass-panel relative flex flex-col overflow-hidden rounded-xl
                    p-6 transition-all duration-300 hover:border-cosmic-cobalt/60
                    hover:shadow-[0_20px_60px_-30px_rgba(29,78,216,0.7)]
                    dark:hover:border-cosmic-gold/50 md:p-8
                  "
                >
                  {/* Detalle de credencial */}
                  <span
                    aria-hidden="true"
                    className="
                      pointer-events-none absolute inset-x-0 top-0 h-1
                      bg-linear-to-r from-cosmic-cobalt/75 via-cosmic-emerald/60
                      to-cosmic-gold/75 dark:from-cosmic-cobalt-light/60
                      dark:via-cosmic-emerald-light/50 dark:to-cosmic-gold/60
                    "
                  />

                  {/* Header de la categoría */}
                  <div className="mb-3 flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="
                        mt-0.5 inline-flex h-10 w-10 shrink-0 items-center
                        justify-center rounded-full border
                        border-cosmic-cobalt/20 bg-cosmic-cobalt/10
                        text-cosmic-cobalt dark:border-cosmic-gold/25
                        dark:bg-cosmic-gold/10 dark:text-cosmic-gold
                      "
                    >
                      <FaAward className="h-4 w-4" />
                    </span>

                    <div>
                      <span
                        className="
                          mb-1 block font-third text-[0.65rem] font-semibold
                          tracking-[0.22em] text-cosmic-cobalt uppercase
                          dark:text-cosmic-gold
                        "
                      >
                        Formación
                      </span>
                      <h2 className="font-first text-xl text-gray-800 dark:text-gray-200 md:text-2xl">
                        {category.category}
                      </h2>
                    </div>
                  </div>

                  {/* Institución */}
                  <p className="mb-5 text-sm leading-relaxed text-gray-500 sm:pl-13 md:text-base dark:text-gray-400">
                    {category.institution}
                  </p>

                  {/* Lista de certificaciones */}
                  <ul className="m-0 list-none p-0">
                    {category.projects.map((project, idx) => (
                      <li
                        key={idx}
                        className="mb-5 border-b border-cosmic-cobalt/10 pb-5 last:mb-0 last:border-b-0 last:pb-0 dark:border-cosmic-emerald-light/10"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
                          <h3 className="flex-1 text-sm font-semibold text-gray-800 md:text-base dark:text-gray-200">
                            {project.title}
                          </h3>

                          <div className="flex shrink-0 flex-wrap items-center gap-2">
                            {project.type && (
                              <span
                                className="
                                  rounded-full border
                                  border-cosmic-emerald/20 bg-cosmic-emerald/10
                                  px-2.5 py-0.5 font-third text-[0.7rem]
                                  font-medium text-cosmic-emerald-deep
                                  dark:border-cosmic-emerald-light/25
                                  dark:bg-cosmic-emerald/15
                                  dark:text-cosmic-emerald-light
                                "
                              >
                                {project.type}
                              </span>
                            )}

                            {project.date && (
                              <span
                                className="
                                  rounded-full border
                                  border-cosmic-cobalt/15 bg-cosmic-cobalt/5
                                  px-2.5 py-0.5 font-third text-[0.7rem]
                                  font-medium text-cosmic-cobalt
                                  dark:border-cosmic-gold/20 dark:bg-cosmic-gold/10
                                  dark:text-cosmic-gold
                                "
                              >
                                {project.date}
                              </span>
                            )}
                          </div>
                        </div>

                        {project.description && (
                          <p className="mt-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                            {project.description}
                          </p>
                        )}

                        {project.features?.length > 0 && (
                          <ul className="mt-3 flex list-none flex-wrap gap-2">
                            {project.features.map(
                              (feature, featureIndex) => (
                                <li
                                  key={featureIndex}
                                  className="
                                    rounded-full border border-cosmic-cobalt/15
                                    bg-cosmic-cobalt/5 px-2.5 py-1 text-xs
                                    font-medium text-cosmic-cobalt
                                    dark:border-cosmic-emerald-light/20
                                    dark:bg-cosmic-emerald/10
                                    dark:text-cosmic-emerald-light
                                  "
                                >
                                  {feature}
                                </li>
                              ),
                            )}
                          </ul>
                        )}

                        <div className="mt-4 flex">
                          <Link
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Ver certificación: ${project.title} (se abre en una nueva pestaña)`}
                            className="
                              group inline-flex items-center gap-2 rounded-lg
                              border border-cosmic-cobalt/25 bg-cosmic-cobalt/5
                              px-3.5 py-2 text-sm font-semibold
                              text-cosmic-cobalt transition-all duration-200
                              hover:-translate-y-0.5 hover:border-cosmic-cobalt
                              hover:bg-cosmic-cobalt hover:text-white
                              hover:shadow-[0_10px_25px_-15px_rgba(29,78,216,0.9)]
                              focus-visible:outline-2 focus-visible:outline-offset-2
                              focus-visible:outline-cosmic-cobalt
                              dark:border-cosmic-gold/25 dark:bg-cosmic-gold/10
                              dark:text-cosmic-gold dark:hover:border-cosmic-gold
                              dark:hover:bg-cosmic-gold
                              dark:hover:text-cosmic-navy
                              dark:focus-visible:outline-cosmic-gold
                            "
                          >
                            Ver certificación
                            <FaExternalLinkAlt
                              className="
                                h-3.5 w-3.5 transition-transform duration-200
                                group-hover:translate-x-0.5
                                group-hover:-translate-y-0.5
                              "
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
