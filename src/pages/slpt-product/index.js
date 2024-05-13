import React from "react";
import Layout from "@layout/Layout";


import SlptDescription from "@pages/slptdescription.";
import SlptBenifits from "@pages/slptbenifits";
import SlptFeature from "@pages/slptfeature";
// import SlptLoadTest from "@pages/slpt-loadtesting";
import SlptFeatureSecond from "@pages/slpt-features";
import SlptBenifitsSeconds from "@pages/slpt-benifits";
import DigiContact from "@components/contact-us/DigiContact";
import LoadTestSlpt from "@pages/loadtestslpt";

const SassCompanyTwoHome = () => {
  return (
    <Layout>
     
    
     <SlptDescription/>
     <SlptBenifits/>
     <SlptFeature/>
     {/* <SlptLoadTest/> */}
     <LoadTestSlpt  />
     <SlptFeatureSecond/>
     <SlptBenifitsSeconds/>
     <DigiContact/>
   
   
    </Layout>
  );
};

export default SassCompanyTwoHome;
