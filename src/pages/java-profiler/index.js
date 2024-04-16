import React from "react";
import Layout from "@layout/Layout";


import JavaDescription from "@pages/javadescription";
import JavaBenifits from "@pages/javabenifits";
import JavaFeatures from "@pages/javafeatures";
import PageHeader from "@components/common/PageHeader";

const JavaProfiler = () => {
  return (
    <Layout>
     
      <PageHeader
        title="Our Latest News and Blogs"
        desc="Completely integrate equity invested partnerships without revolutionary systems. Monotonectally network pandemic e-services via bricks-and-clicks information."
        // blogtags
      />
    <JavaDescription/>
 <JavaBenifits/>
    <JavaFeatures/>
   
    
    </Layout>
  );
};

export default JavaProfiler;
