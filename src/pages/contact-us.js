import React from 'react';
import Layout from '@layout/Layout';

import PageHeader from '@components/common/PageHeader';
// import ContactCard from '@components/contact-us/ContactCard';
// import ContactForm from '@components/contact-us/ContactForm';
import ContactFAQ from '@components/contact-us/ContactFaq';
import DigiContact from '@components/contact-us/DigiContact';

const ContactUs = () => {
  return (
    <Layout title="Contact Us" desc="This is contact us page">
    
      <PageHeader
        title="Contact Us"
        desc="Seamlessly actualize client-based users after out-of-the-box value data through frictionless expertise. Proactively coordinate quality quality vectors vis-a-vis supply chains. Quickly engage client-centric web services."
      />
      {/* <ContactCard /> */}
      {/* <ContactForm /> */}
      <DigiContact/>
      <ContactFAQ/>
  
    </Layout>
  );
};

export default ContactUs;
