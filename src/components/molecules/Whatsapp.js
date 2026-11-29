import React from "react";
import WhatsappLink from "@/components/atoms/WhatsappLink";

const Whatsapp = ({
  message = "Hola Victor, vi tu portafolio y me gustaría contactarte.",
  phoneNumber = "+542612448018",
  showTooltip = true,
  tooltipText = "Chatear por WhatsApp",
  tooltipPosition = "bottom",
  pulseAnimation = true,
  iconSize = 34,
  className = "",
}) => {
  const cleanPhone = phoneNumber.replace(/\D/g, "");
  const whatsappLink = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;

  // Posiciones del tooltip
  const tooltipPositions = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2",
  };

  return (
    <div className={`group relative inline-block ${className}`}>
      <WhatsappLink
        href={whatsappLink}
        src="/whatsapp.svg"
        alt="WhatsApp"
        width={iconSize}
        height={iconSize}
        className={`
          p-2.5 drop-shadow-md
          ${pulseAnimation ? "animate-pulse-slow" : ""}
          hover:animate-none
        `}
      />

      {/* Tooltip */}
      {showTooltip && (
        <span
          role="tooltip"
          className={`
            pointer-events-none absolute z-10 hidden whitespace-nowrap
            rounded-full bg-[#25d366] px-2 py-1 font-third text-xs text-white
            invisible opacity-0 shadow-lg transition-all duration-200
            group-hover:visible group-hover:opacity-100
            md:block ${tooltipPositions[tooltipPosition]}
            ${tooltipPosition === "bottom" ? "group-hover:-translate-y-1.25" : ""}
            ${tooltipPosition === "top" ? "group-hover:translate-y-1.25" : ""}
          `}
        >
          {tooltipText}
        </span>
      )}
    </div>
  );
};

export default Whatsapp;
