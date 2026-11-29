import { NextSeo } from "next-seo";
import TypingEffect from "@/components/molecules/TypingEffect";
import Footer from "@/components/organisms/Footer";

export default function Home() {
  return (
    <>
      <NextSeo
        title="Inicio"
        description="Portfolio profesional de Victor Peinado"
      />

      <main
        id="main-content"
        tabIndex={-1}
        className="
          flex min-h-screen items-center justify-center bg-linear-to-b
          from-gray-50 to-white px-4 pt-20 pb-10
          dark:from-gray-950 dark:to-gray-900
          lg:pt-0 lg:pl-(--navbar-width) xl:pl-(--navbar-width-lg)
        "
      >
        <TypingEffect
          text="Hola, soy Victor Peinado"
          typingSpeed={75}
          subtitle=""
        />
      </main>

      <Footer />
    </>
  );
}
