/* eslint-disable @next/next/no-img-element */
import React from "react";
// import { FaRegCheckCircle } from "react-icons/fa";
// import HeroTitle from "../common/HeroTitle";
import SectionTitle from "@components/common/SectionTitle";
import Link from "next/link";
// import styles from "./style.module.css";

const HeroSectionFourth = () => {
  return (
    <section className={`hero-section ptb-80`}>
      <div className="col-lg-12 col-md-12" style={{ textAlign: "center" }}>
        <br />
        <SectionTitle
          subtitle=""
          title={
            <span className="" style={{ fontSize: "45px" }}>
              Explore Our{" "}
              <span style={{ color: "#fd035a" }}>Advanced Solutions</span>
            </span>
          }
        />
      </div>
      <div className="container">
        <div className="row align-items-center justify-content-lg-between">
          {/* Image section */}
          <div className="col-xl-6 col-lg-6 order-1 order-md-1 order-lg-1">
            <div className="hero-img-wrap position-relative">
              <div className="hero-screen-wrap">
                <div className="mac-screen">
                  <img
                    src="/home/testflexi.png"
                    alt="testflexi"
                    className="position-relative img-fluid rounded-custom"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Content and button section */}
          <div className="col-xl-5 col-lg-5 order-2 order-md-2 order-lg-2">
            <div className="hero-content-wrap mt-5 text-center text-xl-start text-lg-start">
              <div className="col-lg-12 col-md-12">
                {/* <SectionTitle
                  subtitle=""
                  title={
                    <span>
                      <span>
                        <span className={`${styles.customDesign} `}>
                          TestFlexi
                        </span>
                      </span>
                    </span>
                  }
                /> */}
                <h3
                  style={{
                    color: "#FD035A",
                    fontWeight: "700",
                    fontSize: "40px",
                    textShadow: "2px 2px 2px rgba(0, 0, 0, 0.3)",
                  }}
                >
                  TestFlexi
                </h3>
              </div>
              <h4 className="mb-4 fs-2">
                <span className="" style={{ fontSize: "30px" }}>
                  Your Customizable Managed Staging Environment
                </span>
              </h4>
              <p className="mb-4">
                {`Efficient testing is essential for delivering high-quality software. Leverage an on-demand staging environment that is customizable and isolated, promoting enhanced collaboration among teams while seamlessly integrating with CI/CD pipelines for streamlined development workflows.`}
              </p>

              {/* "Get Started" Button */}
              {/* <div className="hero-subscribe-form-wrap pt-4 position-relative m-auto m-xl-0 d-none d-md-block d-lg-block d-xl-block">
                <ul
                  className={`nav subscribe-feature-list mt-3 ${styles.list_left}`}
                >
                  <li className="nav-item">
                    <span className="d-flex align-items-center">
                      <FaRegCheckCircle
                        className={`far me-2 text-primary ${styles.imgColor}`}
                      />
                      Automate Testing
                    </span>
                  </li>
                  <li className="nav-item">
                    <span className="d-flex align-items-center">
                      <FaRegCheckCircle
                        className={`far me-2 text-primary ${styles.imgColor}`}
                      />
                      Rapid Feedback Loops
                    </span>
                  </li>
                  <li className="nav-item">
                    <span className="d-flex align-items-center">
                      <FaRegCheckCircle
                        className={`far me-2 text-primary ${styles.imgColor}`}
                      />
                      Deploy with Confidence
                    </span>
                  </li>
                  <li className="nav-item">
                    <span className="d-flex align-items-center">
                      <FaRegCheckCircle
                        className={`far me-2 text-primary ${styles.imgColor}`}
                      />
                      Managed Services
                    </span>
                  </li>
                  <li className="nav-item">
                    <span className="d-flex align-items-center">
                      <FaRegCheckCircle
                        className={`far me-2 text-primary ${styles.imgColor}`}
                      />
                      Comprehensive Reporting
                    </span>
                  </li>
                  <li className="nav-item">
                    <span className="d-flex align-items-center">
                      <FaRegCheckCircle
                        className={`far me-2 text-primary ${styles.imgColor}`}
                      />
                      Scalable Solutions
                    </span>
                  </li>
                </ul>
              </div> */}
              {/* "Know More" Button */}
              <div className="mt-4">
                <Link href={{ pathname: "/services" }} className="">
                  <div className="btn rounded-pill bg-orange me-3">
                    Get Started
                  </div>
                </Link>
              </div>
              <br />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSectionFourth;
