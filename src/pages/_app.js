import React from "react";
import { DefaultSeo } from "next-seo";
import { MotionConfig } from "framer-motion";
import ThemeContextProvider from "@/context/ThemeContextProvider";
import Navbar from "@/components/organisms/Navbar";
import Header from "@/components/templates/Header";
import "@/styles/globals.css";

const App = ({ Component, pageProps }) => {
  return (
    <>
      <DefaultSeo
        title="Desarrollador Web"
        titleTemplate="%s | Victor Peinado"
        description="Portfolio de Victor Peinado. Explora mis proyectos y habilidades."
        openGraph={{
          type: "website",
          locale: "es_ES",
          url: "https://my-portfolio-victor-nu.vercel.app/",
          site_name: "Victor Peinado Portfolio",
          images: [
            {
              url: "https://my-portfolio-victor-nu.vercel.app/imagenes/agile.png",
              width: 800,
              height: 600,
              alt: "Victor Peinado",
            },
          ],
        }}
        additionalMetaTags={[
          {
            name: "keywords",
            content:
              "Victor Peinado, desarrollador web, React, Next.js, portfolio, frontend, JavaScript",
          },
          {
            name: "author",
            content: "Victor Peinado",
          },
        ]}
        additionalLinkTags={[
          {
            rel: "icon",
            href: "/maletin.svg",
          },
          {
            rel: "apple-touch-icon",
            href: "/maletin.svg",
          },
        ]}
      />

      <ThemeContextProvider>
        <MotionConfig reducedMotion="user">
          {/* Fondo cósmico compartido: nebulosa, polvo estelar y brillo. */}
          <div className="cosmic-backdrop" aria-hidden="true">
            {/* Estrellas fugaces animadas con CSS puro. */}
            <div className="shooting-stars">
              <span className="shooting-star" />
              <span className="shooting-star" />
              <span className="shooting-star" />
              <span className="shooting-star" />
              <span className="shooting-star" />
              <span className="shooting-star" />
              <span className="shooting-star" />
              <span className="shooting-star" />
            </div>
          </div>

          {/* Enlace de salto global: funciona en móvil y escritorio. */}
          <a
            href="#main-content"
            className="
              sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4
              focus:z-100 focus:rounded-md focus:bg-cosmic-navy focus:px-4
              focus:py-2 focus:text-sm focus:font-medium focus:text-cosmic-gold-light
              focus:shadow-lg dark:focus:bg-cosmic-gold dark:focus:text-cosmic-void
            "
          >
            Saltar al contenido principal
          </a>

          <Navbar />
          <Header />
          <Component {...pageProps} />
        </MotionConfig>
      </ThemeContextProvider>
    </>
  );
};

export default App;
