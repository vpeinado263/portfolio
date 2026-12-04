import React, { forwardRef } from "react";

const TypedText = forwardRef(
  (
    {
      text = "",
      subtitle = "",
      showCursor = true,
      cursorVisible = true,
      className = "",
    },
    ref,
  ) => {
    return (
      <div
        className={`
          relative mx-auto flex w-full max-w-4xl flex-col items-center
          justify-center px-4 py-8 md:py-12 lg:px-8 lg:py-16
          ${className}
        `}
      >
        <div className="w-full text-center">
          {/* El texto animado se oculta a lectores de pantalla y se anuncia completo con aria-label. */}
          <h1
            ref={ref}
            aria-label={text}
            className="
              text-gradient-cosmic inline-block min-h-12 max-w-full
              wrap-break-word pb-2 font-second text-2xl leading-tight
              sm:text-3xl md:min-h-16 md:text-4xl lg:text-5xl
            "
          >
            <span aria-hidden="true">{text}</span>
            {showCursor && (
              <span
                aria-hidden="true"
                className={`
                  ml-1 inline-block h-[0.9em] w-0.75 rounded-full
                  bg-linear-to-b from-cosmic-gold via-cosmic-ember
                  to-cosmic-emerald align-[-0.05em] shadow-[0_0_14px_rgba(249,115,22,0.7)]
                  transition-opacity duration-150
                  ${cursorVisible ? "opacity-100" : "opacity-0"}
                `}
              />
            )}
          </h1>

          {/* Subtítulo */}
          {subtitle && (
            <p
              className="
                mt-4 border-t border-cosmic-cobalt/20 pt-4 font-third text-sm
                uppercase tracking-[0.22em] text-cosmic-cobalt
                dark:border-cosmic-gold/20 dark:text-cosmic-emerald-light
                md:text-base
              "
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
    );
  },
);

TypedText.displayName = "TypedText";

export default TypedText;
