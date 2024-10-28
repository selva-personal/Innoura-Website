import React from "react";
import Layout from "@layout/Layout";

import OurTeam from "@components/our-team/OurTeam";
import OurStory from "@components/our-story/OurStory";
import OurOffice from "@components/our-office/OurOffice";
// import SupportOne from "@components/support/SupportOne";
import HeroSectionTwo from "@components/hero-section/HeroSectionTwo";
import TestimonialTwo from "@components/testimonial/TestimonialTwo";
import FeatureImgContentTwo from "@components/feature-img-content/FeatureImgContentTwo";

const AboutUs = () => {
  return (
    <Layout
      title="Innoura Technologies - Our Story & Values"
      desc="Explore the story of Innoura Technologies. Our team is committed to innovation and quality, driving success through advanced technological solutions."
    >
      <HeroSectionTwo />
      <OurStory />
      <FeatureImgContentTwo />
      <OurTeam />
      <TestimonialTwo swiperBgClass="bg-white" />
      <OurOffice />
      {/* <SupportOne className="true" /> */}
    </Layout>
  );
};

export default AboutUs;
