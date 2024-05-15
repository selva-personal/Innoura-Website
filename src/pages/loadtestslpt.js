"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { FaArrowRight, FaCheck } from "react-icons/fa";

const LoadTestSlpt = () => {
  // const [service, setService] = useState(1);
  const [activeId, setActiveId] = useState("load1");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    document.querySelectorAll(".scroll-item").forEach((item) => {
      observer.observe(item);
    });

    return () => {
      document.querySelectorAll(".scroll-item").forEach((item) => {
        observer.unobserve(item);
      });
    };
  }, []);
  console.log(activeId, "activeId");
  return (
    <section>
      <div
        className="container"

        // style={{ marginTop: "120px" }}
      >
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-6">
            <div className="text-center">
              <h2 style={{ marginTop: "40px" }}>
                Why SLPT <span className="" style={{color:"#2465ff"}}>Load Test </span>?
              </h2>
              <p style={{marginBottom:"60px"}}>
                Effortlessly upload, configure, and scale performance tests in
                minutes with SLPT&apos;s intuitive UI and powerful features
              </p>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-2 buttonlist">
            <ul
              className="nav justify-content-center feature-tab-list-2 mb-0"
              id="nav-tab"
              role="tablist"
              // style={{display:"flex", flexDirection:"column", justifyContent:"space-between"}}
            >
              <li className="nav-item" style={{ margin: "7px" }}>
                <Link href="#!">
                  <div
                    className="nav-link active"
                    id="load1"
                    to="#tab-1"
                    data-bs-toggle="tab"
                    data-bs-target="#tab-1"
                    role="tab"
                    aria-selected="false"
                    // onClick={() => {
                    //   setService(1);
                    // }}
                    style={{
                      backgroundColor:
                        activeId === "load1"
                          ? "#175cff"
                          : "hsla(0, 0%, 85%, .25)",
                      color: activeId === "load1" ? "white" : "#575757",
                      border:
                        activeId === "load1"
                          ? "2px solid hsla(0, 0%, 85%, .2)"
                          : "#175cff",
                      transform:
                        activeId === "load1" ? "scale(1.3)" : "scale(1)",
                      margin: activeId === "load1" ? "10px" : "3px",
                    }}
                  >
                    Seamless Testing Execution
                  </div>
                </Link>
              </li>
              <li className="nav-item" style={{ margin: "7px" }}>
                <Link href="#!">
                  <div
                    className="nav-link"
                    to="#tab-2"
                    data-bs-toggle="tab"
                    data-bs-target="#tab-2"
                    role="tab"
                    aria-selected="false"
                    id="load2"
                    // onClick={() => {
                    //   setService(2);
                    // }}
                    style={{
                      backgroundColor:
                        activeId === "load2"
                          ? "#175cff"
                          : "hsla(0, 0%, 85%, .25)",
                      color: activeId === "load2" ? "white" : "#575757",
                      border:
                        activeId === "load2"
                          ? "2px solid hsla(0, 0%, 85%, .2)"
                          : "#175cff",
                      transform:
                        activeId === "load2" ? "scale(1.3)" : "scale(1)",
                      margin: activeId === "load2" ? "10px" : "3px",
                    }}
                  >
                    Rapid Load Testing
                  </div>
                </Link>
              </li>
              <li className="nav-item" style={{ margin: "7px" }}>
                <Link href="#!">
                  <div
                    className="nav-link"
                    to="#tab-3"
                    data-bs-toggle="tab"
                    data-bs-target="#tab-3"
                    role="tab"
                    aria-selected="false"
                    id="load3"
                    // onClick={() => {
                    //   setService(3);
                    // }}
                    style={{
                      backgroundColor:
                        activeId === "load3"
                          ? "#175cff"
                          : "hsla(0, 0%, 85%, .25)",
                      color: activeId === "load3" ? "white" : "#575757",
                      border:
                        activeId === "load3"
                          ? "2px solid hsla(0, 0%, 85%, .2)"
                          : "#175cff",
                      transform:
                        activeId === "load3" ? "scale(1.3)" : "scale(1)",
                      margin: activeId === "load3" ? "10px" : "3px",
                    }}
                  >
                    Enhanced Mobile Integration
                  </div>
                </Link>
              </li>
              <li className="nav-item" style={{ margin: "7px" }}>
                <Link href="#!">
                  <div
                    className="nav-link"
                    to="#tab-4"
                    data-bs-toggle="tab"
                    data-bs-target="#tab-4"
                    role="tab"
                    aria-selected="false"
                    id="load4"
                    // onClick={() => {
                    //   setService(4);
                    // }}
                    style={{
                      backgroundColor:
                        activeId === "load4"
                          ? "#175cff"
                          : "hsla(0, 0%, 85%, .25)",
                      color: activeId === "load4" ? "white" : "#575757",
                      border:
                        activeId === "load4"
                          ? "2px solid hsla(0, 0%, 85%, .2)"
                          : "#175cff",
                      transform:
                        activeId === "load4" ? "scale(1.3)" : "scale(1)",
                      margin: activeId === "load4" ? "10px" : "3px",
                    }}
                  >
                    Automated HTTP Script
                  </div>
                </Link>
              </li>
              <li className="nav-item" style={{ margin: "7px" }}>
                <Link href="#!">
                  <div
                    className="nav-link"
                    to="#tab-4"
                    data-bs-toggle="tab"
                    data-bs-target="#tab-4"
                    role="tab"
                    aria-selected="false"
                    id="load5"
                    // onClick={() => {
                    //   setService(5);
                    // }}
                    style={{
                      backgroundColor:
                        activeId === "load5"
                          ? "#175cff"
                          : "hsla(0, 0%, 85%, .25)",
                      color: activeId === "load5" ? "white" : "#575757",
                      border:
                        activeId === "load5"
                          ? "2px solid hsla(0, 0%, 85%, .2)"
                          : "#175cff",
                      transform:
                        activeId === "load5" ? "scale(1.3)" : "scale(1)",
                      margin: activeId === "load5" ? "10px" : "3px",
                    }}
                  >
                    Dynamic Data Detection
                  </div>
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-10">
            <div className="scrollhead">
              <div className="container ">
                <div
                  className="row"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    width: "100%",
                  }}
                >
                  <div
                    className="tab-content-wrapper pt-60 scroll-item"
                    id="load1"
                  >
                    <div className="row align-items-center">
                      <div className="col-md-6">
                        <div className="text-center mb-5 mb-lg-0">
                          <img
                            src="/slpt/tab_img1.png"
                            alt="Person"
                            className="img-fluid"
                            width={497}
                            height={570}
                          />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="tab-right-content">
                          <h1 className="headingfont">
                            Seamless Testing Execution
                          </h1>
                          <h2 className="headingfont2">
                            Quickly set up large-scale <br />
                            performance tests
                          </h2>
                          <p>
                            Utilize our user-friendly interface to upload and
                            set up scripts, integrating popular open-source
                            tools such as Apache JMeter™, Selenium, Gatling,
                            Grinder, Locust, and more. Enjoy real-time control
                            over parameters like threads, hits/sec, and arrival
                            rates. Leverage our multi-test feature for faster,
                            parallel test cycles and analysis.
                          </p>
                          <ul className="list-unstyled">
                            <li>
                              <i className="text-primary">
                                <FaCheck />
                              </i>
                              <span>User-friendly script setup</span>
                            </li>
                            <li>
                              <i className="text-primary">
                                <FaCheck />
                              </i>
                              <span>Real-time control</span>
                            </li>
                            <li>
                              <i className="text-primary">
                                <FaCheck />
                              </i>
                              <span>Multi-test parallelization</span>
                            </li>
                          </ul>
                          <Link href="/about-us">
                            <div className="text-white link-with-icon text-decoration-none mt-4">
                              Know More About Us
                              <i>
                                <FaArrowRight />
                              </i>
                            </div>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="tab-content-wrapper pt-60 scroll-item"
                    id="load2"
                  >
                    <div className="row align-items-center">
                      <div className="col-md-6">
                        <div className="pe-5 mb-5 mb-lg-0">
                          <img
                            src="/slpt/tab_img2.png"
                            alt="Person"
                            className="img-fluid"
                            width={588}
                            height={591}
                          />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="tab-right-content">
                          <h1 className="headingfont">Rapid Load Testing</h1>
                          <h2 className="headingfont2">
                            Accelerate testing with parallel <br />
                            test execution
                          </h2>
                          <p>
                            SLPT enables simulation of over two million virtual
                            users worldwide. Select AWS, Google, or Azure as
                            your cloud provider. Need testing within your
                            network or cloud? No issue. Employ SLPT&apos;s
                            Dockerized private agents to generate load behind
                            your firewall. Installation is swift, facilitating
                            continuous testing from development to production.
                          </p>
                          <ul className="list-unstyled">
                            <li>
                              <i className="text-primary">
                                <FaCheck />
                              </i>
                              <span>Global user simulation</span>
                            </li>
                            <li>
                              <i className="text-primary">
                                <FaCheck />
                              </i>
                              <span>Cloud provider flexibility</span>
                            </li>
                            <li>
                              <i className="text-primary">
                                <FaCheck />
                              </i>
                              <span>Firewall load generation</span>
                            </li>
                          </ul>
                          <Link href="/about-us">
                            <div className="text-white link-with-icon text-decoration-none mt-4">
                              Know More About Us
                              <i>
                                <FaArrowRight />
                              </i>
                            </div>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="tab-content-wrapper pt-60 scroll-item"
                    id="load3"
                  >
                    <div className="row align-items-center">
                      <div className="col-md-6">
                        <div className="mb-5 mb-lg-0">
                          <img
                            src="/slpt/tab_img3.png"
                            alt="Person"
                            width={555}
                            height={616}
                            className="img-fluid"
                          />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="tab-right-content">
                          <h1 className="headingfont">
                            {" "}
                            Enhanced Mobile Integration
                          </h1>
                          <h2 className="headingfont2">
                            Improved Mobile Testing
                            <br />
                            with SLPT
                          </h2>
                          <p>
                            SLPT&apos;s performance testing seamlessly
                            integrates with mobile testing for comprehensive
                            user experience evaluation. Coupled with Perfecto,
                            it enables testing of both mobile UX and backend
                            under cloud load, scaling up to two million virtual
                            users. The solution replicates authentic mobile
                            traffic patterns. Experience both products in action
                            with a personalized demo.
                          </p>
                          <ul className="list-unstyled">
                            <li>
                              <i className="text-primary">
                                <FaCheck />
                              </i>
                              <span>Mobile integration excellence</span>
                            </li>
                            <li>
                              <i className="text-primary">
                                <FaCheck />
                              </i>
                              <span>Scalable cloud testing</span>
                            </li>
                            <li>
                              <i className="text-primary">
                                <FaCheck />
                              </i>
                              <span>Authentic traffic simulation</span>
                            </li>
                          </ul>
                          <Link href="/about-us">
                            <div className="text-white link-with-icon text-decoration-none mt-4">
                              Know More About Us
                              <i>
                                <FaArrowRight />
                              </i>
                            </div>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="tab-content-wrapper pt-60 scroll-item"
                    id="load4"
                  >
                    <div className="row align-items-center">
                      <div className="col-md-6">
                        <div className="text-center mb-5 mb-lg-0">
                          <img
                            src="/slpt/tab_img2.png"
                            alt="Person"
                            className="img-fluid"
                            width={497}
                            height={570}
                          />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="tab-right-content">
                          <h1 className="headingfont">
                            {" "}
                            Automated HTTP Script
                          </h1>

                          <h2 className="headingfont2">
                            Scriptless Performance
                            <br />
                            Testing with SLPT
                          </h2>
                          <p>
                            Easily construct testing scenarios interactively,
                            ranging from basic single-endpoint tests to
                            intricate multi-step workflows. Choose between
                            various HTTP methods like Get, Post, Put, and more.
                            Apply assertions on different parameters such as
                            Text, Response time, JSONPath, and Regex. Extract
                            and store response data for subsequent requests. Set
                            default addresses, global variables, and headers for
                            multiple calls. Save and commit created scripts
                            using SLPT after each test run.
                          </p>
                          <ul className="list-unstyled">
                            <li>
                              <i className="text-primary">
                                <FaCheck />
                              </i>
                              <span>Interactive scenario building</span>
                            </li>
                            <li>
                              <i className="text-primary">
                                <FaCheck />
                              </i>
                              <span>Versatile HTTP methods</span>
                            </li>
                            <li>
                              <i className="text-primary">
                                <FaCheck />
                              </i>
                              <span>Efficient script management</span>
                            </li>
                          </ul>
                          <Link href="/about-us">
                            <div className="text-white link-with-icon text-decoration-none mt-4">
                              Know More About Us
                              <i>
                                <FaArrowRight />
                              </i>
                            </div>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="tab-content-wrapper pt-60 scroll-item"
                    id="load5"
                  >
                    <div className="row align-items-center">
                      <div className="col-md-6">
                        <div className="text-center mb-5 mb-lg-0">
                          <img
                            src="/slpt/tab_img3.png"
                            alt="Person"
                            className="img-fluid"
                            width={497}
                            height={570}
                          />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="tab-right-content">
                          <h1 className="headingfont">
                            Dynamic Data Detection
                          </h1>
                          <h2 className="headingfont2">
                            Guarantee Accurate API <br />
                            Testing with SLPT&apos;s Auto Correlation Plugin
                          </h2>
                          <p>
                            SLPT&apos;s Auto Correlation feature ensures precise
                            API testing in dynamic environments. This plugin
                            employs advanced algorithms to detect dynamic
                            parameters, eliminating manual updates and saving
                            significant time. Proposed changes are automatically
                            applied, streamlining script preparation for
                            execution. Additionally, users can save correlation
                            rules as templates, enhancing testing efficiency and
                            facilitating collaboration within teams through
                            BlazeMeter&apos;s repository integration.
                          </p>
                          <ul className="list-unstyled">
                            <li>
                              <i className="text-primary">
                                <FaCheck />
                              </i>
                              <span>Dynamic parameter detection</span>
                            </li>
                            <li>
                              <i className="text-primary">
                                <FaCheck />
                              </i>
                              <span>Automatic updates</span>
                            </li>
                            <li>
                              <i className="text-primary">
                                <FaCheck />
                              </i>
                              <span>Template collaboration efficiency</span>
                            </li>
                          </ul>
                          <Link href="/about-us">
                            <div className="text-white link-with-icon text-decoration-none mt-4">
                              Know More About Us
                              <i>
                                <FaArrowRight />
                              </i>
                            </div>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoadTestSlpt;
