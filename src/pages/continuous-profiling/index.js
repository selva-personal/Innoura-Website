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
import PageHeader from "@components/common/PageHeader";

const ContinuousProfiling = () => {
  return (
    <Layout>
      <Navbar />
      <PageHeader
        title="Our Latest News and Blogs"
        desc="Completely integrate equity invested partnerships without revolutionary systems. Monotonectally network pandemic e-services via bricks-and-clicks information."
        // blogtags
      />
      <ProfileDescription/>
   <ProfileBenifits/>
 
     <ProfileFeatures/>
   
      <Footer  />
    </Layout>
  );
};

export default ContinuousProfiling;
