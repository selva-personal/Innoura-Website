import DigiBlog from "@components/blogs/DigiBlog";
import DigiContact from "@components/contact-us/DigiContact";
import NewsLetterTwo from "@components/cta/NewsLetterTwo";
import Customer from "@components/customer/Customer";
import CustomerBrand from "@components/customer/CustomerBrand";
import ContinuousProfilingThree from "@components/feature-img-content/ContinuousProfilingThree";
import JMOTwo from "@components/feature-img-content/JMOTwo";
import SLPTOne from "@components/feature-img-content/SLPTOne";
import HeroFourteen from "@components/hero-section/HeroFourteen";
import HeroSectionFourth from "@components/hero-section/HeroSectionFourth";
import DigiIntegration from "@components/integration/DigiIntegration";
import DigiSerives from "@components/services/DigiServies";
import DigiWhyChoose from "@components/workprocess/DigiWhyChoose";
import DigiWorkProcess from "@components/workprocess/DigiWorkProcess";

import Layout from "@layout/Layout";
import React from "react";

const DigitalMarketing = () => {
  return (
    <Layout title="Boost Your System's Performance with Expert Testing Solutions" desc={`Eliminate performance bottlenecks with our comprehensive engineering and testing services. Our experts ensure your system operates efficiently and securely.`}>
      <HeroFourteen />
      <Customer gray={false}/>
      <CustomerBrand />
      <DigiSerives />
      <NewsLetterTwo />
      <section style={{background:"#f8f9fa"}}>
      <HeroSectionFourth />  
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
