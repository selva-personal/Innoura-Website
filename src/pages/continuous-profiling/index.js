import React from "react";
import Layout from "@layout/Layout";

import WhatContProfiling from "@pages/whatcontprofiling";
import WhyMatrixContProfiling from "@pages/matrixwhycg";
import EmailSUNContProfiling from "@pages/emailcp";
import OurContProfiling from "@pages/ourexperticecp";
import FaqCP from "@pages/faqcp";
import DigiContact from "@components/contact-us/DigiContact";
import BenifitsContProfiling from "@pages/benefitscp";
import FeaturesContProfiling from "@pages/featurescp";

const ContinuousProfiling = () => {
  return (
    <Layout
      title="continuous-profiling"
      desc="Eliminate performance bottlenecks with our comprehensive engineering and testing services. Our experts ensure your system operates efficiently and securely."
    >
      <WhatContProfiling />
      <WhyMatrixContProfiling />
      <FeaturesContProfiling />
      <BenifitsContProfiling />
      <EmailSUNContProfiling />

      <OurContProfiling />
      <FaqCP />
      <DigiContact />
    </Layout>
  );
};

export default ContinuousProfiling;
