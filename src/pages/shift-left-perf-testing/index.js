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
import Matrix from "@pages/matrix";

const SassCompanyTwoHome = () => {
  return (
    <Layout
      title="Revolutionize Your Performance Testing with SLPT Suite"
      desc="Enhance your performance testing with on-demand services and a smooth shift to Shift Left Performance Testing. Test multiple apps seamlessly with our SLPT Suite"
    >
      <SlptDescription />
      <SlptBenifits />
      <SlptFeature />
      <Matrix />
      {/* <SlptLoadTest/> */}
      <LoadTestSlpt />
      <SlptFeatureSecond />
      <SlptBenifitsSeconds />
      <DigiContact />
    </Layout>
  );
};

export default SassCompanyTwoHome;
