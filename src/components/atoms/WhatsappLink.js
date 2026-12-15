import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

const WhatsappLink = ({
  href,
  src,
  alt = "WhatsApp",
  phoneNumber,
  message = "Hola Víctor, vi tu web y quiero consultar. ¿Me das más info?",
  width = 34,
  height = 34,
  showGlow = true,
  glowIntensity = "medium",
  animationType = "rotate",
  useIcon = false,
  iconColor = "#25D366",
  showTooltip = false,
  tooltipText = "Contáctame por WhatsApp",
  className = "",
}) => {
  const [isHovered, setIsHovered] = useState(false);

  // Construir href si solo se proporciona el número
  const cleanPhone = phoneNumber?.replace(/\D/g, "");
  const whatsappHref = cleanPhone
    ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`
    : href;

  // Las clases deben ser estáticas para que Tailwind las genere en el build.
  const glowClasses = {
    low: "hover:drop-shadow-[0_4px_8px_rgba(37,211,102,0.2)]",
    medium: "hover:drop-shadow-[0_4px_12px_rgba(37,211,102,0.3)]",
    high: "hover:drop-shadow-[0_4px_16px_rgba(37,211,102,0.4)]",
  };

  // Animaciones según tipo
  const getAnimation = () => {
    switch (animationType) {
      case "rotate":
        return {
          rotate: isHovered ? 360 : 0,
          scale: isHovered ? 1.1 : 1,
        };
      case "pulse":
        return {
          scale: isHovered ? [1, 1.1, 1] : 1,
        };
      case "bounce":
        return {
          y: isHovered ? [0, -5, 0] : 0,
        };
      default:
        return {
          scale: isHovered ? 1.1 : 1,
        };
    }
  };

  // Transiciones según animación
  const getTransition = () => {
    if (animationType === "pulse" || animationType === "bounce") {
      return {
        duration: 0.8,
        repeat: Infinity,
        repeatType: "reverse",
      };
    }
    return {
      duration: 0.5,
      type: "spring",
      stiffness: 300,
    };
  };

  const linkClasses = `
    relative inline-block cursor-pointer overflow-hidden rounded-full
    bg-transparent no-underline transition-all duration-300 ease-in-out
    active:scale-95 active:opacity-80
    focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cosmic-cobalt dark:focus-visible:outline-cosmic-gold
    ${showGlow ? glowClasses[glowIntensity] : ""}
    ${className}
  `;

  return (
    <div className="relative inline-block">
      <Link
        href={whatsappHref || "#"}
        className={linkClasses}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={alt}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
      >
        <motion.div
          animate={getAnimation()}
          transition={getTransition()}
          className="flex items-center justify-center transition-all duration-300"
        >
          {useIcon ? (
            <FaWhatsapp
              size={width}
              color={iconColor}
              className="transition-transform duration-300"
              aria-hidden="true"
            />
          ) : (
            <Image
              className="object-contain transition-[filter] duration-300 group-hover:brightness-110"
              src={src}
              alt={alt}
              width={width}
              height={height}
              priority={false}
              style={{
                width: width,
                height: height,
              }}
            />
          )}
        </motion.div>
      </Link>

      {/* Tooltip */}
      {showTooltip && isHovered && (
        <motion.div
          role="tooltip"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="
            absolute -top-10 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap
            rounded-lg bg-cosmic-navy px-3 py-1 text-sm text-cosmic-gold-light
            shadow-lg after:absolute after:top-full after:left-1/2
            after:-translate-x-1/2 after:border-4 after:border-transparent
            after:border-t-cosmic-navy dark:bg-cosmic-gold dark:text-cosmic-void
            dark:after:border-t-cosmic-gold
          "
        >
          {tooltipText}
        </motion.div>
      )}
    </div>
  );
};

export default WhatsappLink;
