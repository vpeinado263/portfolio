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
        flex-col border-r border-gray-200 bg-white px-4 py-6
        transition-colors duration-300 dark:border-gray-800 dark:bg-gray-900
        lg:flex
      "
    >
      {/* Identidad */}
      <div className="mb-6 px-3">
        <p className="font-second text-xl text-gray-900 dark:text-gray-100">
          Victor Peinado
        </p>
        <p className="mt-1 text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
          
        </p>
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
          group mt-6 flex w-full items-center gap-3 rounded-lg border border-gray-200
          bg-gray-50 px-3 py-2.5 text-sm font-medium text-gray-700
          transition-colors duration-200 hover:bg-gray-100
          focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500
          dark:border-gray-800 dark:bg-gray-800/60 dark:text-gray-300
          dark:hover:bg-gray-800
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
