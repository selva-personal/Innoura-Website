"use client";
import React, { useState } from "react";
import Layout from "@layout/Layout";
import PageHeader from "@components/common/PageHeader";
import TabOne from "@components/services/TabOne";

import { service_list } from "@utils/data";
import ServiceFAQ from "@components/services/ServiceFaq";
// import ServiceTypes from "@components/services/ServiceTypes";
import Features from "@components/services/Features";
import DigiContact from "@components/contact-us/DigiContact";
import CoreFeatures from "./corefeatures";

const Services = () => {
  const [service, setService] = useState("Performance Engineering");

  return (
    <Layout
      title="Expert Performance Engineering & Cyber Security Services"
      desc="Enhance system performance with our specialized services in Performance Engineering, Testing, Chaos Engineering, and Cyber Security for unbeatable efficiency.  "
    >
      <PageHeader
        title="Quality Software Services"
        desc="Elevating businesses with seamless, reliable software solutions. Your partner for quality software services excellence."
      />
      <TabOne items={service_list} setService={setService} service={service} />
      <CoreFeatures />
      {/* <ServiceTypes service={service}/> */}
      <Features service={service} />
      <ServiceFAQ service={service} />
      {/* <ContactForm/> */}
      <DigiContact />
    </Layout>
  );
};

export default Services;
