import React from "react";
import Layout from "@layout/Layout";
import Footer from "@layout/Footer/Footer";
import Navbar from "@layout/Header/Navbar";

import SupportOne from "@components/support/SupportOne";

import SlptDescription from "@pages/slptdescription.";
import SlptBenifits from "@pages/slptbenifits";
import SlptFeature from "@pages/slptfeature";

const SassCompanyTwoHome = () => {
  return (
    <Layout>
      <Navbar />
     <SlptDescription/>
     <SlptBenifits/>
     <SlptFeature/>
   
      <Footer  />
    </Layout>
  );
};

export default SassCompanyTwoHome;
