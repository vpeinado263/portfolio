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
              inline-block min-h-12 max-w-full wrap-break-word font-second
              text-2xl leading-tight text-gray-900 sm:text-3xl md:min-h-16
              md:text-4xl lg:text-5xl dark:text-gray-100
            "
          >
            <span aria-hidden="true">{text}</span>
            {showCursor && (
              <span
                aria-hidden="true"
                className={`
                  ml-1 inline-block h-[0.9em] w-0.75 rounded-full
                  bg-blue-500 align-[-0.05em] transition-opacity duration-150
                  dark:bg-blue-400 ${cursorVisible ? "opacity-100" : "opacity-0"}
                `}
              />
            )}
          </h1>

          {/* Subtítulo */}
          {subtitle && (
            <p
              className="
                mt-4 border-t border-gray-200 pt-4 font-third text-sm
                uppercase tracking-wider text-gray-600 dark:border-gray-800
                dark:text-gray-400 md:text-base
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
