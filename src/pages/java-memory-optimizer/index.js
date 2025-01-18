import React from "react";
import Layout from "@layout/Layout";
// import JmoDescription from "@pages/jmodescription";
import JmoBenifits from "@pages/jmobenifits";
import JmoThree from "@pages/jmofeatures";
import HighlightsJmo from "@pages/highlightsjmo";
import JmoFeatures from "@pages/featuresjmo";
import DigiIntegration from "@components/integration/DigiIntegration";
import DigiContact from "@components/contact-us/DigiContact";
import JmoDescription2 from "@pages/jmodiscripsion2";
import Head from "next/head";
const JmoProduct = () => {
  return (
    <>
      <Head>
        <link rel="canonical" href="https://innoura.com/" />
      </Head>
      <Layout
        title="Maximize Memory Efficiency with AI-GC Analyzer Tools"
        desc="Discover how AI-GC Analyzer enhances memory management, optimizing performance and efficiency in your applications. Experience advanced solutions today!"
      >
        {/* <PageHeader
        title="Our Latest News and Blogs"
        desc="Completely integrate equity invested partnerships without revolutionary systems. Monotonectally network pandemic e-services via bricks-and-clicks information."
        blogtags
      /> */}
        {/* <JmoDescription/> */}
        <JmoDescription2 />
        <JmoBenifits />
        <JmoThree />
        <HighlightsJmo />
        <JmoFeatures />
        <DigiIntegration />
        <DigiContact />
      </Layout>
    </>
  );
};

export default JmoProduct;
