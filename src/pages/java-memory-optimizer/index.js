import React from "react";
import Layout from "@layout/Layout";
import Footer from "@layout/Footer/Footer";
import Navbar from "@layout/Header/Navbar";


import JmoDescription from "@pages/jmodescription";
import JmoBenifits from "@pages/jmobenifits";
import JmoFeatures from "@pages/jmofeatures";

const JmoProduct = () => {
  return (
    <Layout>
      <Navbar />
      <JmoDescription/>
  <JmoBenifits/>
     <JmoFeatures/>
   
      <Footer  />
    </Layout>
  );
};

export default JmoProduct;
