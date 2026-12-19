import React from "react";
import { NextSeo } from "next-seo";
import Certifications from "@/components/templates/Certifications";
import Footer from "@/components/organisms/Footer";

const CertificationsPage = () => {
  return (
    <>
      <NextSeo title="Formación y certificaciones" />
      <main
        id="main-content"
        tabIndex={-1}
        className="min-h-screen pt-20 lg:pt-0 lg:pl-(--navbar-width) xl:pl-(--navbar-width-lg)"
      >
        <Certifications />
      </main>
      <Footer />
    </>
  );
};

export default CertificationsPage;
