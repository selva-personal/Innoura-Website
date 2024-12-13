/* eslint-disable @next/next/no-img-element */

import React from "react";
import styles from "./style.module.css";

// import SectionTitle from "../components/common/SectionTitle";

const SlptFeatureSecond = () => {
  return (
    <section className="feature-section ptb-120">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-9 col-md-12" style={{ marginBottom: "30px" }}>
            {/* <SectionTitle
               subtitle="Build Quality"
               title="Our Special Features"
                description="
                Revolutionize workflows effortlessly with SLPT's intuitive interface, unparalleled efficiency, and seamless collaboration capabilities"
                centerAlign
              /> */}
            <h2 style={{ textAlign: "center", fontSize: "45px" }}>
              Our Special{" "}
              <span className="" style={{ color: "#fd035a" }}>
                Features
              </span>
            </h2>
            <p style={{ textAlign: "center" }}>
              Our Performance Testing Services, available on-demand and
              pay-as-you-go, adapt to your environment swiftly and are hosted
              indefinitely on the Assurity Cloud Platform. Run scalable tests
              across various apps for comprehensive validation.
            </p>
          </div>
        </div>
        <div className="row align-items-center">
          <div className="col-lg-4 col-md-6">
            <div className={`position-relative ${styles.zoomImage}`}>
              <div className="cta-card rounded-custom text-center custom-shadow p-5 bg-white mt-4 mt-lg-0 mt-md-0 z-2">
                <div className="    ">
                  <img
                    src="/slpt/mirror-test-features.png"
                    alt="icon"
                    style={{ fontSize: "10px", width: "18%" }}
                    className={`${styles.zoomImage} `}
                  />
                </div>
                <h3 className="h5 mt-2">Mirror Test</h3>
                <p className="mb-0">
                  Compares application builds, evaluating performance metrics to
                  detect differences between target and baseline versions.
                </p>
              </div>

              {/* <div className="dot-shape-bg position-absolute z--1 left--40 top--40">
                  <img src="/shape/dot-big-square.svg" alt="shape" />
                </div> */}
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className={`position-relative ${styles.zoomImage}`}>
              <div className="cta-card rounded-custom text-center custom-shadow p-5 bg-white mt-4 mt-lg-0 mt-md-0">
                <div className="">
                  <img
                    className={`${styles.zoomImage}`}
                    src="/slpt/apm-integration-and-server-side-metrics.png"
                    alt="apm-integration-and-server-side-metrics"
                    style={{ fontSize: "10px", width: "16%" }}
                  />
                </div>

                <h3 className="h5">APM Integration and Server-side Metrics</h3>
                <p className="mb-0">
                  Allows real-time monitoring and observation of application
                  data metrics.
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className={`position-relative ${styles.zoomImage}`}>
              <div className="cta-card rounded-custom text-center custom-shadow p-5 bg-white mt-4 mt-lg-0">
                <div className="">
                  <img
                    className={`${styles.zoomImage}`}
                    src="/slpt/test-environment-integration.png"
                    alt="test-environment-integration"
                    style={{ fontSize: "10px", width: "16%" }}
                  />
                </div>
                <h3 className="h5">Test Environment Integration</h3>
                <p className="mb-0">
                  Instant creation of test environments, eliminating user effort
                  and enabling testing with provided application data.
                </p>
              </div>

              {/* <div className="dot-shape-bg position-absolute z--1 right--40 bottom--40">
                  <img src="/shape/dot-big-square.svg" alt="shape" />
                </div> */}
            </div>
          </div>
        </div>
        <div
          className="row align-items-center justify-content-center"
          style={{ marginTop: "60px" }}
        >
          <div className="col-lg-4 col-md-6">
            <div className={`position-relative ${styles.zoomImage}`}>
              <div className="cta-card rounded-custom text-center custom-shadow p-5 bg-white mt-4 mt-lg-0 mt-md-0 z-2">
                <div className="    ">
                  <img
                    className={`${styles.zoomImage}`}
                    src="/slpt/test-script-generation-via-postman.png"
                    alt="test-script-generation-via-postman"
                    style={{ fontSize: "10px", width: "16%" }}
                  />
                </div>
                <h3 className="h5">Test Script Generation via Postman</h3>
                <p className="mb-0">
                  Converts Postman collections into JMX scripts for use with
                  SLPT.
                </p>
              </div>

              {/* <div className="dot-shape-bg position-absolute z--1 left--40 top--40">
                  <img src="/shape/dot-big-square.svg" alt="shape" />
                </div> */}
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className={`position-relative ${styles.zoomImage}`}>
              <div className="cta-card rounded-custom text-center custom-shadow p-5 bg-white mt-4 mt-lg-0">
                <div className="    ">
                  <img
                    className={`${styles.zoomImage}`}
                    src="/slpt/on-demand-profiling-integration.png"
                    alt="on-demand-profiling-integration"
                    style={{ fontSize: "10px", width: "16%" }}
                  />
                </div>
                <h3 className="h5">On-Demand Profiling Integration</h3>
                <p className="mb-0">
                  SLPT triggers On-Demand Profiling for CPU, Memory, and Thread
                  issues.
                </p>
              </div>

              {/* <div className="dot-shape-bg position-absolute z--1 right--40 bottom--40">
                  <img src="/shape/dot-big-square.svg" alt="shape" />
                </div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SlptFeatureSecond;
