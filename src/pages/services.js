"use client";
import React, { useState } from "react";
import Layout from "@layout/Layout";
import TabOne from "@components/services/TabOne";
import { service_list } from "@utils/data";
import ServiceFAQ from "@components/services/ServiceFaq";
// import ServiceTypes from "@components/services/ServiceTypes";
import Features from "@components/services/Features";
import DigiContact from "@components/contact-us/DigiContact";
import CoreFeatures from "./corefeatures";
import PageHeader from "@components/common/PageHeader";
// import PricingOne from "@components/pricing/PricingOne";
// import ServiceTypes from "@components/services/ServiceTypes";
import Head from "next/head";
import styles from "./style.module.css";
const Services = () => {
  const [service, setService] = useState("Managed Stage");

  return (
    <>
      <Head>
        <link rel="canonical" href="https://innoura.com/continuous-profiling" />
        <link rel="canonical" href="https://innoura.com" />
      </Head>

      <Layout
        title="Expert Performance Engineering & Cyber Security Services"
        desc="Enhance system performance with our specialized services in Performance Engineering, Testing, Chaos Engineering, and Cyber Security for unbeatable efficiency."
      >
        <div
          id="pageHeaderCarousel"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          <div className="carousel-indicators">
            <span
              data-bs-target="#pageHeaderCarousel"
              data-bs-slide-to="0"
              className="active"
            ></span>
            <span
              data-bs-target="#pageHeaderCarousel"
              data-bs-slide-to="1"
            ></span>
          </div>

          <div className="carousel-inner">
            <div className="carousel-item active">
              <PageHeader
                title="Elevate Your Business with Quality Software Services"
                desc="Elevating businesses with seamless, reliable software solutions. Your partner for quality software services excellence."
              />
            </div>
            <div className="carousel-item">
              <PageHeader
                title="Transform Your Development Process with TestFlexi"
                desc="Unlock the full potential of your software development with dynamic environments that enhance quality and speed."
              />
            </div>
          </div>
          <div className={`${styles.carousel_control_prev}`}>
            <a
              className={`carousel-control-prev `}
              href="#pageHeaderCarousel"
              role="button"
              data-bs-slide="prev"
            >
              <span
                className={`carousel-control-prev-icon `}
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Previous</span>
            </a>
          </div>
          <div className={`${styles.carousel_control_next}`}>
            <a
              className={`carousel-control-next`}
              href="#pageHeaderCarousel"
              role="button"
              data-bs-slide="next"
            >
              <span
                className="carousel-control-next-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Next</span>
            </a>
          </div>
        </div>
        <TabOne
          items={service_list}
          setService={setService}
          service={service}
        />
        {/* <PricingOne /> */}
        {/* <ServiceTypes service={service}/> */}
        <Features service={service} />
        <CoreFeatures />
        <ServiceFAQ service={service} />
        {/* <ContactForm/> */}
        <DigiContact />
      </Layout>
    </>
  );
};

export default Services;
