import React, { useState } from "react";
import Layout from "@layout/Layout";
import PageHeader from "@components/common/PageHeader";
import TabOne from "@components/services/TabOne";
import ContactForm from "@components/contact-us/ContactForm";
import { service_list } from "@utils/data";
import ServiceFAQ from "@components/services/ServiceFaq";
import ServiceTypes from "@components/services/ServiceTypes";
import Features from "@components/services/Features";

const services = () => {
const [service, setService] = useState("Performance Engineering")
  return (
    <Layout title="Services" desc="this is services page  ">
      <PageHeader
        title="Quality Software Services"
        desc="Elevating businesses with seamless, reliable software solutions. Your partner for quality software services excellence."
      />
      <TabOne items={service_list} setService={setService}/>
      <ServiceTypes service={service}/>

      <Features service={service}/>

      <ServiceFAQ service={service} />
      <ContactForm/>
    </Layout>
  );
};

export default services;
