import React from "react";
import SocialLink from "@/components/molecules/SocialLink";
import Whatsapp from "@/components/molecules/Whatsapp";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="
        relative w-full border-t border-cosmic-cobalt/15 bg-white/70
        backdrop-blur-xl transition-colors duration-300 dark:border-white/10
        dark:bg-cosmic-void/60 lg:pl-(--navbar-width)
        xl:pl-(--navbar-width-lg)
      "
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-6 md:px-6 md:py-8 lg:px-8">
        <div className="flex flex-col items-center gap-4 lg:flex-row lg:justify-between">
          {/* Enlaces sociales */}
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
            <SocialLink
              href="https://github.com/vpeinado263/"
              iconSrc="/github.svg"
              iconAlt="GitHub"
              iconWidth={24}
              iconHeight={24}
              platform="github"
              variant="iconOnly"
              size="md"
              showTooltip={true}
              tooltipText="GitHub"
            />

            <SocialLink
              href="https://www.linkedin.com/in/victor-peinado1739/"
              iconSrc="/linkedin.svg"
              iconAlt="LinkedIn"
              iconWidth={24}
              iconHeight={24}
              platform="linkedin"
              variant="iconOnly"
              size="md"
              showTooltip={true}
              tooltipText="LinkedIn"
            />

            <Whatsapp
              iconSize={24}
              showTooltip={true}
              tooltipText="WhatsApp"
              tooltipPosition="top"
              pulseAnimation={false}
            />

            <SocialLink
              href="https://drive.google.com/uc?export=download&id=1wm3sVY8fGI0lUPPTNN9Z5zA9Fe7wGofy"
              iconSrc="/file.svg"
              iconAlt="Descargar Currículum Vitae"
              iconWidth={24}
              iconHeight={24}
              platform="cv"
              size="md"
              className="gap-1.5"
              showTooltip={true}
              tooltipText="Descargar currículum"
              target="_self"
              download="CV_Victor_Peinado.pdf"
            >
              <span className="text-sm">CV</span>
            </SocialLink>
          </div>

          {/* Copyright */}
          <p
            className="
              text-center text-xs text-gray-500 dark:text-gray-400
              md:text-sm lg:text-right
            "
          >
            © {currentYear} Victor Peinado. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
