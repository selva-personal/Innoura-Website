/* eslint-disable @next/next/no-img-element */
import React from "react";
// import Link from "next/link";
// import { FaRegCheckCircle } from "react-icons/fa";
// import HeroTitle from "../components/common/HeroTitle";

const JmoDescription2 = () => {
  return (
    <section
      className="hero-section ptb-120 text-white bg-dark"
      //   style={{
      //     background: "url('/hero-dot-bg.png')no-repeat center right",
      //   }}
    >
      <div className="container">
        <div className="row justify-content-center text-center text-lg-start align-items-center">
          <div className="col-lg-6 col-md-10">
            <div className="hero-content-wrap mt-5 mt-lg-0 mt-xl-0">
              {/* <HeroTitle
                title="Build Better App with Quiety Software"
                desc="Proactively coordinate quality quality vectors vis-a-vis
                  supply chains. Quickly engage client-centric web services."
              /> */}
               <h1 style={{fontSize:"71px", color:"#64cdac"}}>
               Java Memory Optimizer   {" "}
                <span className="" style={{color:"#64cdac"}}> (JMO)</span>
              </h1>
              <h3 className="mt-5">
                Advanced Memory Management Using 
                <br />{" "}
                <span className="" style={{ color: "#2465ff" }}>
                  AI-GC Analyzer
                </span>
              </h3>
              <p className="mb-4  textcolorlanding">
                Optimize JMO performance effortlessly with AI-driven insights
                and tailored heap settings recommendations.
              </p>

              {/* <div className="action-btns mt-5">
                <Link href="/request-for-demo" >
                  <div className="btn btn-primary me-3">Request Demo</div>
                </Link>
                <Link href="/contact-us" >
                  <div className="btn btn-outline-light">Contact Us</div>
                </Link>
              </div>
              <ul className="nav subscribe-feature-list d-flex justify-content-center justify-content-lg-start w-100 mt-3">
                <li className="nav-item">
                  <span className="ms-0">
                    <FaRegCheckCircle className="far me-2 text-primary" />
                    Free 14-day trial
                  </span>
                </li>
                <li className="nav-item">
                  <span>
                    <FaRegCheckCircle className="far me-2 text-primary" />
                    No credit card required
                  </span>
                </li>
              </ul> */}

              {/* <div className="d-flex justify-content-center justify-content-lg-start mt-5">
                <img
                  src="/awards-01.svg"
                  alt="awards"
                  className="me-4 img-fluid"
                />
                <img src="/awards-02.svg" alt="awards" className="img-fluid" />
              </div> */}
            </div>
          </div>
          <div className="col-lg-6 col-md-8">
            <div
              className="hero-img-wrap position-relative app-screen-bg mt-5"
              //   style={{
              //     backgroundImage: "url(/shape/shape-bg-3.svg)",
              //   }}
            >
              {/* <ul className="position-absolute animate-element parallax-element shape-service">
                <li className="layer" data-depth="0.03">
                  <img
                    src="/color-shape/image-4.svg"
                    alt="shape"
                    className="img-fluid position-absolute color-shape-1"
                  />
                </li>
                <li className="layer" data-depth="0.02">
                  <img
                    src="/color-shape/feature-2.svg"
                    alt="shape"
                    className="img-fluid position-absolute color-shape-2 z-5"
                  />
                </li>
                <li className="layer" data-depth="0.03">
                  <img
                    src="/color-shape/feature-3.svg"
                    alt="shape"
                    className="img-fluid position-absolute color-shape-3"
                  />
                </li>
              </ul> */}

              <img
                src="jmo/java-memory-optimizer.jpeg"
                alt="java-memory-optimizer"
                className="img-fluid position-relative z-5"
                style={{
                  borderRadius: "20px",
                  boxShadow:
                    "rgba(17, 17, 26, 0.1) 0px 8px 24px, rgba(17, 17, 26, 0.1) 0px 16px 56px, rgba(17, 17, 26, 0.1) 0px 24px 80px",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JmoDescription2;
