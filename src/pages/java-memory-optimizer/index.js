import React from "react";
import Layout from "@layout/Layout";



import JmoDescription from "@pages/jmodescription";
import JmoBenifits from "@pages/jmobenifits";

import PageHeader from "@components/common/PageHeader";
import JmoThree from "@pages/jmofeatures";
import HighlightsJmo from "@pages/highlightsjmo";

const JmoProduct = () => {
  return (
    <Layout>
     
      <PageHeader
        title="Our Latest News and Blogs"
        desc="Completely integrate equity invested partnerships without revolutionary systems. Monotonectally network pandemic e-services via bricks-and-clicks information."
        // blogtags
      />
      <JmoDescription/>
  <JmoBenifits/>
    <JmoThree/>
    <HighlightsJmo/>
   
   
    </Layout>
  );
};

export default JmoProduct;
