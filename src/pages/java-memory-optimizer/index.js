import React from "react";
import Layout from "@layout/Layout";
import Footer from "@layout/Footer/Footer";
import Navbar from "@layout/Header/Navbar";


import JmoDescription from "@pages/jmodescription";
import JmoBenifits from "@pages/jmobenifits";
import JmoFeatures from "@pages/jmofeatures";
import PageHeader from "@components/common/PageHeader";

const JmoProduct = () => {
  return (
    <Layout>
      <Navbar />
      <PageHeader
        title="Our Latest News and Blogs"
        desc="Completely integrate equity invested partnerships without revolutionary systems. Monotonectally network pandemic e-services via bricks-and-clicks information."
        // blogtags
      />
      <JmoDescription/>
  <JmoBenifits/>
     <JmoFeatures/>
   
      <Footer  />
    </Layout>
  );
};

export default JmoProduct;
