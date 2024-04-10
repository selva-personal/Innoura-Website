import React, { useState } from "react";

import Layout from "@layout/Layout";
import Footer from "@layout/Footer/Footer";
import Navbar from "@layout/Header/Navbar";
import PageHeader from "@components/common/PageHeader";
import ServiceOne from "@components/services/ServiceOne";
import SupportOne from "@components/support/SupportOne";
import TestimonialTwo from "@components/testimonial/TestimonialTwo";
import TabOne from "@components/services/TabOne";
import ContactForm from "@components/contact-us/ContactForm";
import ContactFAQ from "@components/contact-us/ContactFaq";
import GameFaq from "@components/faq/GameFaq";
import { service_list } from "@utils/data";
import FeatureImgContentFive from "@components/services/FeatureImgContentFive";

const services = () => {
const [service, setService] = useState("Performance Engineering")
  return (
    <Layout title="Services" desc="this is services page  ">
      <PageHeader
        title="Quality Software Services"
        desc="Elevating businesses with seamless, reliable software solutions. Your partner for quality software services excellence."
      />
      <TabOne items={service_list} setService={setService}/>
      <FeatureImgContentFive service={service}/>
      <GameFaq></GameFaq>
      <ContactForm/>
    </Layout>
  );
};

export default services;
