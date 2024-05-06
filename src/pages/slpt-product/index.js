import React from "react";
import Layout from "@layout/Layout";


import SlptDescription from "@pages/slptdescription.";
import SlptBenifits from "@pages/slptbenifits";
import SlptFeature from "@pages/slptfeature";
import SlptLoadTest from "@pages/slpt-loadtesting";
import SlptFeatureSecond from "@pages/slpt-features";
import SlptBenifitsSeconds from "@pages/slpt-benifits";

const SassCompanyTwoHome = () => {
  return (
    <Layout>
     
    
     <SlptDescription/>
     <SlptBenifits/>
     <SlptFeature/>
     <SlptLoadTest/>
     <SlptFeatureSecond/>
     <SlptBenifitsSeconds/>
   
   
    </Layout>
  );
};

export default SassCompanyTwoHome;
