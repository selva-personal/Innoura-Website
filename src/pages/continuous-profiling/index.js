import React from "react";
import Layout from "@layout/Layout";
import Footer from "@layout/Footer/Footer";
import Navbar from "@layout/Header/Navbar";


import JmoDescription from "@pages/jmodescription";
import JmoBenifits from "@pages/jmobenifits";
import JmoFeatures from "@pages/jmofeatures";
import ProfileBenifits from "@pages/profilebenifits";
import ProfileFeatures from "@pages/profilefeatures";
import ProfileDescription from "@pages/profiledescription";

const ContinuousProfiling = () => {
  return (
    <Layout>
      <Navbar />
      <ProfileDescription/>
   <ProfileBenifits/>
 
     <ProfileFeatures/>
   
      <Footer  />
    </Layout>
  );
};

export default ContinuousProfiling;
