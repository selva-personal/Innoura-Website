import React from "react";
import Layout from "@layout/Layout";
import JpLandingPage from "@pages/jplandingpage";
import JpHowWork from "@pages/jphowitwork";
import JpWhentoUse from "@pages/jpwhentouse";
import JpBenifits from "@pages/jpbenifits";
import JavaFeaturs from "@pages/jpfeatures";
import JpBlogs from "@pages/jpblogs";
import JpCta from "@pages/jpcta";


const JavaProfiler = () => {
  return (
    <Layout>
      <JpLandingPage />
      <JpHowWork/>
      <JpWhentoUse />
      <JpBenifits />
      <JavaFeaturs />
      <JpBlogs />
      <JpCta />
    </Layout>
  );
};

export default JavaProfiler;
