import React from "react";
import Layout from "@layout/Layout";

import PageHeader from "@components/common/PageHeader";
// import ContactCard from '@components/contact-us/ContactCard';
// import ContactForm from '@components/contact-us/ContactForm';
import ContactFAQ from "@components/contact-us/ContactFaq";
import DigiContact from "@components/contact-us/DigiContact";

const ContactUs = () => {
  return (
    <Layout title="Get in Touch - Contact Innoura Technologies" desc="We’d love to hear from you! Contact Innoura Technologies for all your questions and support needs. Our dedicated team is here for you.">
      <PageHeader
        title="Contact Us"
        desc="Get in Touch - Contact Innoura Technologies."
      />
      {/* <ContactCard /> */}
      {/* <ContactForm /> */}
      <DigiContact />
      <ContactFAQ />
    </Layout>
  );
};

export default ContactUs;
