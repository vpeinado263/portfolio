import React from "react";
import { NextSeo } from "next-seo";
import Insights from "@/components/templates/Insights";
import Footer from "@/components/organisms/Footer";

const InsightsPage = () => {
  return (
    <>
      <NextSeo title="Insights" />
      <main
        id="main-content"
        tabIndex={-1}
        className="min-h-screen pt-20 lg:pt-0 lg:pl-(--navbar-width) xl:pl-(--navbar-width-lg)"
      >
        <Insights />
      </main>
      <Footer />
    </>
  );
};

export default InsightsPage;
