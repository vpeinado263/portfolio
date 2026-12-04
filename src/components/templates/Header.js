import React, { useContext, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { motion } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";
import { ThemeContext } from "@/context/ThemeContextProvider";
import MyMenu from "@/components/molecules/MyMenu";

const Header = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const isDark = theme === "dark";

  const closeMenu = () => {
    setMenuOpen(false);
    requestAnimationFrame(() => menuButtonRef.current?.focus());
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Cierra el menú al navegar a otra página.
  useEffect(() => {
    setMenuOpen(false);
  }, [router.asPath]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        requestAnimationFrame(() => menuButtonRef.current?.focus());
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        className={`
          fixed top-0 right-0 left-0 z-40 border-b
          transition-all duration-300 lg:hidden
          ${
            scrolled
              ? "border-cosmic-cobalt/15 bg-white/80 shadow-[0_10px_40px_-24px_rgba(29,78,216,0.6)] backdrop-blur-xl dark:border-white/10 dark:bg-cosmic-void/75"
              : "border-transparent bg-white/70 backdrop-blur-md dark:bg-cosmic-void/60"
          }
        `}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 md:px-6">
          {/* Marca */}
          <Link
            href="/"
            className="
              text-gradient-cosmic rounded-md font-second text-lg font-semibold
              no-underline transition-opacity hover:opacity-80
              focus-visible:outline-2 focus-visible:outline-offset-2
              focus-visible:outline-cosmic-cobalt dark:focus-visible:outline-cosmic-gold
            "
          >
            Victor Peinado
          </Link>

          <div className="flex items-center gap-1">
            {/* Cambio de tema */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Cambiar a modo ${isDark ? "claro" : "oscuro"}`}
              className="
                group flex h-10 w-10 items-center justify-center rounded-full
                transition-colors duration-200 hover:bg-cosmic-cobalt/10
                focus-visible:outline-2 focus-visible:outline-offset-2
                focus-visible:outline-cosmic-cobalt dark:focus-visible:outline-cosmic-gold dark:hover:bg-white/10
              "
            >
              <Image
                src={isDark ? "/imagenes/sunDark.png" : "/imagenes/sun.png"}
                alt=""
                width={32}
                height={32}
                priority
                className="h-7 w-7 object-contain transition-transform duration-300 group-hover:rotate-12"
              />
            </button>

            {/* Menú móvil */}
            <button
              type="button"
              ref={menuButtonRef}
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="
                flex h-10 w-10 items-center justify-center rounded-full
                text-lg text-cosmic-navy transition-colors duration-200
                hover:bg-cosmic-cobalt/10 focus-visible:outline-2
                focus-visible:outline-offset-2 focus-visible:outline-cosmic-cobalt dark:focus-visible:outline-cosmic-gold
                dark:text-cosmic-gold-light dark:hover:bg-white/10
              "
            >
              {menuOpen ? (
                <FaTimes aria-hidden="true" />
              ) : (
                <FaBars aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Se renderiza fuera del header para que position: fixed sea relativo al viewport. */}
      <MyMenu mobile open={menuOpen} onClose={closeMenu} />
    </>
  );
};

export default Header;
