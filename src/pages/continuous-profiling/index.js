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
      title="Boost Performance with Continuous Profiling Techniques"
      desc="Optimize your applications using continuous profiling to reveal inefficiencies. Make swift, informed decisions with the guidance of Innoura's experts."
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
