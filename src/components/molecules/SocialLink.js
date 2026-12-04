import React from "react";
import LinkText from "@/components/atoms/LinkText";
import Icon from "@/components/atoms/Icon";
import { motion } from "framer-motion";
import { useState } from "react";

const SocialLink = ({
  href,
  iconSrc,
  iconAlt,
  iconWidth = 20,
  iconHeight = 20,
  children,
  platform,
  variant = "default",
  size = "md",
  showText = true,
  showTooltip = false,
  tooltipText,
  tooltipPosition = "top",
  className = "",
  onClick,
  ...props
}) => {
  const [isActive, setIsActive] = useState(false);
  const isExternal = href?.startsWith("http") || href?.startsWith("//");

  // Mapa de colores por plataforma
  const platformColors = {
    github: { hover: "hover:bg-[#24292e]" },
    linkedin: { hover: "hover:bg-[#0077b5]" },
    whatsapp: { hover: "hover:bg-[#25d366]" },
    twitter: { hover: "hover:bg-[#1DA1F2]" },
    instagram: { hover: "hover:bg-[#E4405F]" },
    cv: { hover: "hover:bg-gray-400" },
  };

  // Tamaños
  const sizeClasses = {
    sm: {
      container: "px-3 py-1.5 text-xs gap-1.5",
      iconOnly: "p-1.5",
      text: "text-xs",
    },
    md: {
      container: "px-4 py-2 text-sm gap-2",
      iconOnly: "p-2.5",
      text: "text-sm",
    },
    lg: {
      container: "px-5 py-2.5 text-base gap-2.5",
      iconOnly: "p-2.5",
      text: "text-base",
    },
  }[size];

  // Variantes
  const variantClasses = {
    default: "rounded-full",
    iconOnly: "rounded-full",
    rounded: "rounded-lg",
    square: "rounded-none",
  }[variant];

  const isIconOnly = variant === "iconOnly" || !children || !showText;
  const tooltipLabel = tooltipText || children || platform || iconAlt;

  // Tooltip
  const tooltipClasses = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2",
  }[tooltipPosition];

  const platformColor = platform ? platformColors[platform] : null;

  const linkClasses = `
    inline-flex items-center ${isIconOnly ? sizeClasses.iconOnly : sizeClasses.container}
    ${variantClasses}
    no-underline
    border border-cosmic-cobalt/20 bg-white/70 text-gray-700 backdrop-blur
    transition-all duration-200 ease-in-out
    hover:-translate-y-0.5 hover:shadow-md
    ${platformColor ? platformColor.hover : "hover:bg-gray-100"}
    ${platformColor ? "hover:text-white" : ""}
    dark:border-white/10 dark:bg-white/5 dark:text-gray-300
    ${platformColor ? "" : "dark:hover:bg-white/10"}
    relative
    ${className}
  `;

  return (
    <div className="relative inline-block">
      <LinkText
        href={href}
        className={linkClasses}
        color="inherit"
        ariaLabel={isIconOnly ? tooltipLabel : undefined}
        showExternalIcon={false}
        onMouseEnter={() => setIsActive(true)}
        onMouseLeave={() => setIsActive(false)}
        onFocus={() => setIsActive(true)}
        onBlur={() => setIsActive(false)}
        onClick={onClick}
        {...(isExternal
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        {...props}
      >
        <Icon
          src={iconSrc}
          alt={iconAlt}
          width={iconWidth}
          height={iconHeight}
          className={`
            transition-transform duration-200
            ${isActive ? "scale-110" : "scale-100"}
          `}
        />
        {!isIconOnly && (
          <span className={`${sizeClasses.text} font-medium`}>{children}</span>
        )}
      </LinkText>

      {/* Tooltip */}
      {showTooltip && isIconOnly && isActive && (
        <motion.div
          role="tooltip"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`
            pointer-events-none absolute z-50 ${tooltipClasses}
            whitespace-nowrap rounded bg-cosmic-navy px-2 py-1 text-xs
            text-cosmic-gold-light shadow-lg dark:bg-cosmic-gold
            dark:text-cosmic-void
          `}
        >
          {tooltipLabel}
        </motion.div>
      )}
    </div>
  );
};

export default SocialLink;
