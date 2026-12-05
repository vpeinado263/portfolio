import React from "react";
import { NextSeo } from "next-seo";
import Footer from "@/components/organisms/Footer";
import Projects from "@/components/templates/Projects";
import collaborativeProjectsData from "@/data/collaborativeProjects";

const CollaborativeProjectsPage = () => {
  return (
    <>
      <NextSeo title="Proyectos Colaborativos" />
      <main
        id="main-content"
        tabIndex={-1}
        className="min-h-screen pt-20 lg:pt-0 lg:pl-(--navbar-width) xl:pl-(--navbar-width-lg)"
      >
        <Projects projectsData={collaborativeProjectsData} />
      </main>
      <Footer />
    </>
  );
};

export default CollaborativeProjectsPage;
