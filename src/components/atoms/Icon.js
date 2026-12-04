import React, { useEffect, useState } from "react";
import Image from "next/image";

const Icon = ({
  src,
  alt,
  width = 24,
  height = 24,
  className = "",
  onClick,
  grayscale = false,
  hoverEffect = "scale", // "scale" | "rotate" | "glow"
}) => {
  const [imageError, setImageError] = useState(false);

  // Si cambia el origen, volvemos a intentar cargar la imagen.
  useEffect(() => {
    setImageError(false);
  }, [src]);

  const handleKeyDown = (event) => {
    if (!onClick) return;

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onClick(event);
    }
  };

  // Determinar clases de hover según el efecto seleccionado
  const getHoverClasses = () => {
    switch (hoverEffect) {
      case "scale":
        return "hover:scale-110";
      case "rotate":
        return "hover:rotate-12 hover:scale-110";
      case "glow":
        return "hover:drop-shadow-[0_0_8px_currentColor] hover:scale-110";
      default:
        return "";
    }
  };

  // Fallback cuando la imagen no carga
  if (imageError) {
    return (
      <div
        className={`
          inline-flex items-center justify-center rounded
          bg-gray-100 text-xs font-bold uppercase text-gray-600
          dark:bg-gray-800 dark:text-gray-300 ${className}
        `}
        style={{ width, height }}
        onClick={onClick}
        onKeyDown={handleKeyDown}
        role={onClick ? "button" : undefined}
        tabIndex={onClick ? 0 : undefined}
        aria-label={onClick ? alt : undefined}
      >
        <span>{alt?.charAt(0) || "?"}</span>
      </div>
    );
  }

  // Clases base para el wrapper
  const wrapperClasses = `
    inline-flex items-center justify-center
    leading-none transition-all duration-300
    ${onClick ? "cursor-pointer" : ""}
    ${
      onClick
        ? "focus-visible:outline-2 focus-visible:outline-cosmic-cobalt dark:focus-visible:outline-cosmic-gold focus-visible:outline-offset-2 focus-visible:rounded"
        : ""
    }
    ${className}
  `;

  // Clases para la imagen
  const imageClasses = `
    block object-contain
    transition-all duration-300 ease-[cubic-bezier(0.175,0.885,0.32,1.275)]
    animate-fadeIn
    ${grayscale ? "opacity-80 grayscale hover:opacity-100 hover:grayscale-0" : ""}
    ${getHoverClasses()}
    active:scale-90 active:opacity-80
  `;

  return (
    <div
      className={wrapperClasses}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={onClick ? alt : undefined}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={imageClasses}
        onError={() => setImageError(true)}
      />
    </div>
  );
};

export default Icon;
