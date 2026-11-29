import React from "react";
import { NextSeo } from "next-seo";
import Footer from "@/components/organisms/Footer";
import Projects from "@/components/templates/Projects";

const ProjectsPage = () => {
  return (
    <>
      <NextSeo title="Proyectos" />
      <main
        id="main-content"
        tabIndex={-1}
        className="min-h-screen bg-linear-to-b from-gray-50 to-white pt-20 lg:pt-0 lg:pl-(--navbar-width) xl:pl-(--navbar-width-lg) dark:from-gray-950 dark:to-gray-900"
      >
        <Projects />
      </main>
      <Footer />
    </>
  );
};

export default ProjectsPage;
