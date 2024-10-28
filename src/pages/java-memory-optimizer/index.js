import React from "react";
import Layout from "@layout/Layout";

// import JmoDescription from "@pages/jmodescription";
import JmoBenifits from "@pages/jmobenifits";

//
import JmoThree from "@pages/jmofeatures";
import HighlightsJmo from "@pages/highlightsjmo";
import JmoFeatures from "@pages/featuresjmo";
import DigiIntegration from "@components/integration/DigiIntegration";
import DigiContact from "@components/contact-us/DigiContact";
import JmoDescription2 from "@pages/jmodiscripsion2";

const JmoProduct = () => {
  return (
    <Layout
      title="java-memory-optimizer"
      desc="Eliminate performance bottlenecks with our comprehensive engineering and testing services. Our experts ensure your system operates efficiently and securely."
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
  );
};

export default JmoProduct;
