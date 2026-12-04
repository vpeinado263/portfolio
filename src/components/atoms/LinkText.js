import React from "react";
import Link from "next/link";

const LinkText = ({
  href,
  children,
  className = "",
  external = false,
  target,
  rel,
  onClick,
  ariaLabel,
  variant = "default",
  size = "md",
  color = "primary",
  disabled = false,
  showExternalIcon = true,
  underline = "none",
  ...props
}) => {
  const isExternal =
    external || href?.startsWith("http") || href?.startsWith("//");

  const externalProps = isExternal
    ? {
        target: target || "_blank",
        rel: rel || "noopener noreferrer",
      }
    : {};

  // Tamaños
  const sizeClasses =
    {
      sm: "text-sm gap-1",
      md: "text-base gap-1.5",
      lg: "text-lg gap-2",
    }[size] || "text-base gap-1.5";

  // Colores
  const colorClasses =
    {
      primary:
        "text-cosmic-cobalt dark:text-cosmic-cobalt-light hover:text-cosmic-ember dark:hover:text-cosmic-gold",
      secondary:
        "text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300",
      gray: "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white",
      inherit: "text-inherit",
    }[color] || "";

  // Subrayado
  const underlineClasses =
    {
      none: "no-underline",
      hover: "no-underline hover:underline",
      always: "underline",
    }[underline] || "no-underline";

  const baseClasses = `
    inline-flex items-center ${sizeClasses}
    cursor-pointer no-underline
    transition-all duration-200 ease-in-out
    font-first
    focus-visible:outline-2 focus-visible:outline-cosmic-cobalt dark:focus-visible:outline-cosmic-gold focus-visible:outline-offset-2 focus-visible:rounded
    ${disabled ? "pointer-events-none cursor-not-allowed opacity-50" : ""}
    ${colorClasses}
    ${underlineClasses}
  `;

  const getVariantClasses = () => {
    switch (variant) {
      case "highlight":
        return "font-semibold border-b-2 border-transparent hover:border-current";

      case "buttonLike":
        return `
          bg-white/70 dark:bg-white/5
          px-4 py-2 md:px-3 md:py-1.5
          rounded-full border border-cosmic-cobalt/20 dark:border-white/10
          hover:bg-white dark:hover:bg-white/10
          hover:border-cosmic-ember/60 dark:hover:border-cosmic-gold/50
          shadow-sm hover:shadow
        `;

      case "withIcon":
        return "inline-flex items-center gap-2";

      case "nav":
        return "px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800";

      case "footer":
        return "text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300";

      default:
        return "hover:-translate-y-0.5 active:translate-y-0";
    }
  };

  const externalClass =
    isExternal && showExternalIcon
      ? "after:content-['↗'] after:text-xs after:ml-1 after:opacity-70"
      : "";

  const combinedClassName = `
    ${baseClasses}
    ${getVariantClasses()}
    ${externalClass}
    ${className}
  `;

  const handleClick = (event) => {
    if (disabled) {
      event.preventDefault();
      return;
    }

    if (onClick) onClick(event);
  };

  return (
    <Link
      href={href}
      className={combinedClassName}
      onClick={handleClick}
      aria-label={ariaLabel}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : undefined}
      {...(isExternal ? externalProps : {})}
      {...props}
    >
      {children}
    </Link>
  );
};

export default LinkText;
