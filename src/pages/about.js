import { NextSeo } from "next-seo";
import About from "@/components/templates/About";
import Footer from "@/components/organisms/Footer";

export default function AboutPage() {
  return (
    <>
      <NextSeo title="Sobre mí" />
      <main
        id="main-content"
        tabIndex={-1}
        className="min-h-screen pt-20 lg:pt-0 lg:pl-(--navbar-width) xl:pl-(--navbar-width-lg)"
      >
        <About />
      </main>
      <Footer />
    </>
  );
}
