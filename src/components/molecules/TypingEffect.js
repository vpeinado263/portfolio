import React, { useEffect, useState } from "react";
import TypedText from "@/components/atoms/TypedText";

const TypingEffect = ({
  text = "Hola, soy Victor Peinado",
  typingSpeed = 50,
  cursor = true,
  subtitle = "Bienvenido",
  className = "Saludo",
}) => {
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    if (!text) {
      setDisplayText("");
      setIsTyping(false);
      return;
    }

    // Respeta la preferencia de movimiento reducido: muestra el texto completo.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplayText(text);
      setIsTyping(false);
      setCursorVisible(true);
      return;
    }

    let currentIndex = 0;
    let timeoutId;
    let cursorInterval;

    setDisplayText("");
    setIsTyping(true);

    const typeCharacter = () => {
      if (currentIndex < text.length) {
        currentIndex += 1;
        setDisplayText(text.slice(0, currentIndex));
        timeoutId = setTimeout(typeCharacter, typingSpeed);
      } else {
        setIsTyping(false);
      }
    };

    timeoutId = setTimeout(typeCharacter, typingSpeed);
    cursorInterval = setInterval(() => {
      setCursorVisible((previous) => !previous);
    }, 500);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(cursorInterval);
    };
  }, [text, typingSpeed]);

  return (
    <div className={`flex w-full items-center justify-center ${className}`}>
      <TypedText
        text={displayText}
        subtitle={subtitle}
        showCursor={cursor}
        cursorVisible={isTyping ? true : cursorVisible}
      />
    </div>
  );
};

export default TypingEffect;
