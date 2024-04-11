import React from "react";
import Layout from "@layout/Layout";
import Footer from "@layout/Footer/Footer";
import Navbar from "@layout/Header/Navbar";

import SupportOne from "@components/support/SupportOne";

import SlptDescription from "@pages/slptdescription.";
import SlptBenifits from "@pages/slptbenifits";
import SlptFeature from "@pages/slptfeature";
import PageHeader from "@components/common/PageHeader";

const SassCompanyTwoHome = () => {
  return (
    <Layout>
      <Navbar />
      <PageHeader
        title="Our Latest News and Blogs"
        desc="Completely integrate equity invested partnerships without revolutionary systems. Monotonectally network pandemic e-services via bricks-and-clicks information."
        // blogtags
      />
     <SlptDescription/>
     <SlptBenifits/>
     <SlptFeature/>
   
      <Footer  />
    </Layout>
  );
};

export default SassCompanyTwoHome;
