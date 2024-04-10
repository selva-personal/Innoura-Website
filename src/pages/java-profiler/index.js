import React from "react";
import Layout from "@layout/Layout";
import Footer from "@layout/Footer/Footer";
import Navbar from "@layout/Header/Navbar";


import JmoDescription from "@pages/jmodescription";
import JmoBenifits from "@pages/jmobenifits";
import JmoFeatures from "@pages/jmofeatures";
import JavaDescription from "@pages/javadescription";
import JavaBenifits from "@pages/javabenifits";
import JavaFeatures from "@pages/javafeatures";

const JavaProfiler = () => {
  return (
    <Layout>
      <Navbar />
    <JavaDescription/>
 <JavaBenifits/>
    <JavaFeatures/>
   
      <Footer  />
    </Layout>
  );
};

export default JavaProfiler;
