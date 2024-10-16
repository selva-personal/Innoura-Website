import DigiBlog from "@components/blogs/DigiBlog";
import DigiContact from "@components/contact-us/DigiContact";
import NewsLetterTwo from "@components/cta/NewsLetterTwo";
import CustomerBrand from "@components/customer/CustomerBrand";
import ContinuousProfilingThree from "@components/feature-img-content/ContinuousProfilingThree";
import JMOTwo from "@components/feature-img-content/JMOTwo";
import SLPTOne from "@components/feature-img-content/SLPTOne";
import HeroFourteen from "@components/hero-section/HeroFourteen";
import DigiIntegration from "@components/integration/DigiIntegration";
import DigiSerives from "@components/services/DigiServies";
import DigiWhyChoose from "@components/workprocess/DigiWhyChoose";
import DigiWorkProcess from "@components/workprocess/DigiWorkProcess";

import Layout from "@layout/Layout";
import React from "react";

const DigitalMarketing = () => {
  return (
    <Layout title="Home">
      <HeroFourteen />
      <CustomerBrand />
      <DigiSerives />
      <NewsLetterTwo />
      <section style={{background:"#8d938d"}}>
      <SLPTOne />
      <JMOTwo />
      <ContinuousProfilingThree />
      </section>
      <DigiWhyChoose />
      <DigiWorkProcess />
      <DigiIntegration />
      <DigiBlog />
      <DigiContact />
    </Layout>
  );
};

export default DigitalMarketing;
