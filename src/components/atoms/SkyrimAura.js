import React from "react";

/**
 * Aura decorativa inspirada en las constelaciones de habilidades de Skyrim.
 * Azul = Magia, rojo = Salud/Guerrero, verde = Aguante/Ladrón.
 */
const SkyrimAura = () => (
  <span className="skyrim-aura" aria-hidden="true">
    <svg
      className="skyrim-constellation"
      viewBox="0 0 360 190"
      width="360"
      height="190"
      fill="none"
      focusable="false"
      aria-hidden="true"
    >
      <g className="skyrim-lines">
        <path
          className="skyrim-line skyrim-line--magicka"
          d="M28 132 L78 88 L132 108 L184 56"
        />
        <path
          className="skyrim-line skyrim-line--health"
          d="M78 88 L112 150 L170 164 L220 130"
        />
        <path
          className="skyrim-line skyrim-line--stamina"
          d="M184 56 L236 88 L220 130 L282 112 L326 148"
        />
        <path
          className="skyrim-line skyrim-line--stamina"
          d="M282 112 L342 84"
        />
      </g>

      <g className="skyrim-stars">
        <circle
          className="skyrim-star skyrim-star--magicka"
          cx="28"
          cy="132"
          r="1.8"
        />
        <circle
          className="skyrim-star skyrim-star--magicka"
          cx="132"
          cy="108"
          r="1.8"
        />
        <circle
          className="skyrim-star skyrim-star--health"
          cx="112"
          cy="150"
          r="1.8"
        />
        <circle
          className="skyrim-star skyrim-star--health"
          cx="220"
          cy="130"
          r="2"
        />
        <circle
          className="skyrim-star skyrim-star--stamina"
          cx="184"
          cy="56"
          r="2"
        />
        <circle
          className="skyrim-star skyrim-star--stamina"
          cx="326"
          cy="148"
          r="1.8"
        />
        <circle
          className="skyrim-star skyrim-star--stamina"
          cx="342"
          cy="84"
          r="1.6"
        />
      </g>

      <g className="skyrim-sparks">
        <path
          className="skyrim-spark skyrim-spark--magicka"
          d="M78 83 L79.4 86.6 L83 88 L79.4 89.4 L78 93 L76.6 89.4 L73 88 L76.6 86.6 Z"
        />
        <path
          className="skyrim-spark skyrim-spark--health"
          d="M170 159 L171.4 162.6 L175 164 L171.4 165.4 L170 169 L168.6 165.4 L165 164 L168.6 162.6 Z"
        />
        <path
          className="skyrim-spark skyrim-spark--stamina"
          d="M282 107 L283.4 110.6 L287 112 L283.4 113.4 L282 117 L280.6 113.4 L277 112 L280.6 110.6 Z"
        />
      </g>
    </svg>
  </span>
);

export default SkyrimAura;
