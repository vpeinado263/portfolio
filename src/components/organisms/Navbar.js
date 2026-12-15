import React, { useContext } from "react";
import Image from "next/image";
import MyMenu from "@/components/molecules/MyMenu";
import { ThemeContext } from "@/context/ThemeContextProvider";

const Navbar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const isDark = theme === "dark";

  return (
    <aside
      className="
        fixed top-0 left-0 z-40
        hidden h-screen w-(--navbar-width) xl:w-(--navbar-width-lg)
        flex-col border-r border-gray-200/70 bg-white/80 px-4 py-6
        backdrop-blur-xl transition-colors duration-300
        dark:border-white/10 dark:bg-cosmic-void/70
        lg:flex
      "
    >
      {/* Filo de luz cósmica en el borde superior. */}
      <span
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-x-0 top-0 h-px
          bg-linear-to-r from-transparent via-cosmic-cobalt to-transparent
          dark:via-cosmic-gold
        "
      />

      {/* Identidad */}
      <div className="mb-6 px-3">
        <span
            className="
              mb-2 inline-flex items-center gap-2 rounded-full border
              border-cosmic-cobalt/25 bg-white/70 px-4 py-1.5 font-third
              text-[0.7rem] font-medium tracking-[0.22em] text-cosmic-navy
              uppercase shadow-[0_10px_40px_-20px_rgba(29,78,216,0.7)]
              backdrop-blur dark:border-cosmic-gold/25 dark:bg-white/5
              dark:text-cosmic-gold-light
            "
          >
            Portfolio personal
          </span>
      </div>

      {/* Navegación con scroll propio */}
      <div className="min-h-0 flex-1 overflow-y-auto">
        <MyMenu />
      </div>

      {/* Cambio de tema también disponible en escritorio */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={`Cambiar a modo ${isDark ? "claro" : "oscuro"}`}
        className="
          group mt-6 flex w-full items-center gap-3 rounded-lg border
          border-cosmic-cobalt/20 bg-white/60 px-3 py-2.5 text-sm font-medium
          text-cosmic-navy transition-all duration-200 hover:border-cosmic-emerald/40
          hover:bg-white hover:shadow-[0_10px_30px_-18px_rgba(16,185,129,0.8)]
          focus-visible:outline-2 focus-visible:outline-offset-2
          focus-visible:outline-cosmic-cobalt dark:focus-visible:outline-cosmic-gold dark:border-white/10
          dark:bg-white/5 dark:text-cosmic-gold-light
          dark:hover:border-cosmic-gold/40 dark:hover:bg-white/10
        "
      >
        <Image
          src={isDark ? "/imagenes/sunDark.png" : "/imagenes/sun.png"}
          alt=""
          width={32}
          height={32}
          className="h-7 w-7 object-contain transition-transform duration-300 group-hover:rotate-12"
        />
        <span>{isDark ? "Modo claro" : "Modo oscuro"}</span>
      </button>
    </aside>
  );
};

export default Navbar;
