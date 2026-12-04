import React from "react";
import { motion } from "framer-motion";
import { useState } from "react";

const HobbiesData = [
  {
    category: "Tecnología",
    color: "#1d4ed8",
    items: [
      {
        name: "Herramientas de Gestión",
        description: "Notion para procesos, registros y organización de datos",
      },
    ],
  },
  {
    category: "Salud",
    color: "#0d9488",
    items: [
      {
        name: "Ciclismo",
        description: "Rutas de 20km diarios para mantener el estado físico",
      },
    ],
  },
  {
    category: "Arte",
    color: "#f97316",
    items: [
      {
        name: "Cuchillería Artesanal",
        description: "Diseño y creación de piezas únicas de colección",
      },
    ],
  },
  {
    category: "Naturaleza",
    color: "#10b981",
    items: [
      {
        name: "Apicultura",
        description: "Apiario de abejas, cuidado y mantenimiento de colmenas",
      },
    ],
  },
];

const Hobbies = () => {
  const [activeCategory, setActiveCategory] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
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
      id="hobbies"
      className="mx-auto min-h-screen w-full max-w-7xl px-4 py-10 md:px-8 md:py-16 lg:px-12 lg:py-20"
    >
      <motion.h1
        className="
          text-gradient-cosmic mb-10 text-center font-second text-3xl
          font-bold md:mb-14 md:text-4xl lg:mb-16 lg:text-5xl
        "
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Mis Hobbies e Intereses
      </motion.h1>

      <motion.div
        className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 xl:grid-cols-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {HobbiesData.map((category, index) => (
          <motion.div
            key={index}
            className={`
              relative isolate overflow-hidden rounded-2xl border-2
              bg-white/70 p-6 backdrop-blur-md transition-all duration-300
              hover:shadow-[0_24px_70px_-36px_rgba(29,78,216,0.8)]
              dark:bg-cosmic-ink/50 md:p-8
              ${activeCategory === index ? "shadow-2xl" : ""}
            `}
            variants={itemVariants}
            whileHover={{ y: -5 }}
            onMouseEnter={() => setActiveCategory(index)}
            onMouseLeave={() => setActiveCategory(null)}
            style={{
              borderColor:
                activeCategory === index ? category.color : "transparent",
            }}
          >
            {/* Barra superior de color */}
            <div
              className="absolute inset-x-0 top-0 h-2 transition-opacity duration-300"
              style={{
                background: category.color,
                opacity: activeCategory === index ? 1 : 0.5,
              }}
            />

            {/* Header de la categoría */}
            <div className="mt-2 mb-6">
              <h2 className="font-first text-xl text-gray-800 dark:text-gray-200 md:text-2xl">
                {category.category}
              </h2>
            </div>

            {/* Lista de hobbies */}
            <ul className="space-y-3">
              {category.items.map((item, idx) => (
                <motion.li
                  key={idx}
                  className="
                    flex items-start gap-3 rounded-lg bg-cosmic-cobalt/5 p-3
                    transition-all duration-200 hover:translate-x-1
                    hover:bg-cosmic-cobalt/10 dark:bg-white/5
                    dark:hover:bg-white/10
                  "
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <div className="flex-1">
                    <strong className="mb-1 block text-sm text-gray-800 dark:text-gray-200 md:text-base">
                      {item.name}
                    </strong>
                    <span className="text-xs text-gray-500 dark:text-gray-400 md:text-sm">
                      {item.description}
                    </span>
                  </div>
                </motion.li>
              ))}
            </ul>

            {/* Efecto de glow por detrás del contenido */}
            {activeCategory === index && (
              <motion.div
                className="pointer-events-none absolute inset-0 -z-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.1 }}
                style={{ background: category.color }}
                aria-hidden="true"
              />
            )}
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Hobbies;
