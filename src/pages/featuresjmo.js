/* eslint-disable @next/next/no-img-element */
import React from "react";

// import SectionTitle from "../components/common/SectionTitle";

const JmoFeatures = () => {
  return (
    <section className="feature-section" style={{ marginBottom: "370px" }}>
      <div className="container-fluid">
        {/* <SectionTitle
                classNam="text-center"
                title="With all the Features You Need"
                description="Efficiently analyze garbage collection logs for optimal performance and resource management insights"
              /> */}
        <div className="col-lg-12">
          <div className="mk-title text-center">
            <h2 className="mt-3 mb-0 mk-heading">
              With all the <span className="text-pink">Features</span>
              You Need
            </h2>
          </div>
        </div>
        <div className="feature-container mx-xl-5 position-relative  rounded-custom">
          {/* <img
          src="/jmo/jmo-bacground.jpg"
          alt="feature-bg"
          className="feature-bg-mockup position-absolute w-100 h-100 left-0 right-0 top-0 bottom-0 rounded-custom"
        /> */}
          <div className="container">
            <div className="row">
              <div className="col-lg-6 ">
                <div className="feature-bg-img-content position-relative z-5">
                  <ul
                    className="list-unstyled d-flex flex-wrap list-two-col mt-5 mb-0"
                    style={{ color: "#002147" }}
                  >
                    <li className="py-3">
                      <div className="feature-number  mb-2 d-flex lineboldicon">
                        <div className="feature-icon  pb-5 rounded-custom bg-primary  iconspaceright">
                          
                          <img src="/jmo/GC-Tuning-Insights.svg" alt="icon" style={{width:"46%" }}  />
                      
                        </div>
                        <div className="featureicon"> GC Tuning Insights </div>
                      </div>
                      <p>
                        Our platform offers top-tier telemetry data, perfect for
                        fine-tuning Garbage Collection processes, ensuring
                        optimal performance and resource utilization{" "}
                      </p>
                    </li>
                    <li className="py-3">
                      <div className="feature-number  mb-2 d-flex lineboldicon">
                        <div className="feature-icon  pb-5 rounded-custom bg-danger iconspaceright">
                          <img src="/jmo/G1-Garbage-Support.svg" alt="icon" style={{width:"46%" }} />
                        </div>
                        <div className="featureicon"> G1 Garbage Support </div>
                      </div>
                      <p>
                        Supply comprehensive aid for navigating the latest
                        iterations of Java, including optimizing strategies like
                        the G1 garbage collector.{" "}
                      </p>
                    </li>
                    <li className="py-3">
                      <div className="feature-number  mb-2 d-flex lineboldicon">
                        <div className="feature-icon  pb-5 rounded-custom bg-danger iconspaceright">
                          <img
                          style={{width:"46%"}}
                            src="/jmo/Kernel-Performance-Insights.svg"
                            alt="icon"
                            className="fa-2x text-white"
                          />
                        </div>
                        <div className="featureicon">
                          {" "}
                          Kernel Performance {" "}
                        </div>
                      </div>
                      <p>
                        Offers deeper insights intokernel and user space
                        timings, alongside object creation statistics{" "}
                      </p>
                    </li>
                    <li className="py-3">
                      <div className="feature-number  mb-2 d-flex lineboldicon">
                        <div className="feature-icon  pb-5 rounded-custom bg-dark iconspaceright">
                          <img src="/jmo/Java-Memory-Evaluation.svg" alt="icon" style={{width:"46%" }}  />
                        </div>
                        <div className="featureicon">
                          Java Memory Evaluation{" "}
                        </div>
                      </div>
                      <p>
                        Thorough Analysis of Java Memory Management for Enhanced
                        Performance{" "}
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-6 ">
                <div className="feature-bg-img-content position-relative z-5">
                  <ul
                    className="list-unstyled d-flex flex-wrap list-two-col mt-5 mb-0"
                    style={{ color: "#002147" }}
                  >
                    <li className="py-3">
                      <div className="feature-number  mb-2 d-flex lineboldicon">
                        <div className="feature-icon  pb-5 rounded-custom bg-dark iconspaceright">
                          <img src="/jmo/Java-9-Logging-Compatibility.svg" alt="icon" style={{width:"46%" }} />
                        </div>
                        <div className="featureicon">
                          Java 9 Logging Compatibility{" "}
                        </div>
                      </div>
                      <p>
                      
                      Java 9 introduced modifications to GC logging, and we demonstrate exceptional proficiency in adapting to and supporting its revised format.{" "}
                      </p>
                    </li>
                    <li className="py-3">
                      <div className="feature-number  mb-2 d-flex lineboldicon">
                        <div className="feature-icon  pb-5 rounded-custom bg-primary iconspaceright">
                          <img src="/jmo/Efficiency-Monitoring-Tool.svg" alt="icon" style={{width:"46%" }} />
                        </div>
                        <div className="featureicon">
                          Efficiency Monitoring Tool{" "}
                        </div>
                      </div>
                      <p>
                        Delivers comprehensive insights on memory usage and the
                        overall GC process efficiency{" "}
                      </p>
                    </li>
                    <li className="py-3">
                      <div className="feature-number  mb-2 d-flex lineboldicon">
                        <div className="feature-icon  pb-5 rounded-custom bg-primary iconspaceright">
                          <img src="/jmo/Instant-GC-Log-Review.svg" alt="icon" style={{width:"46%" }}  />
                        </div>
                        <div className="featureicon">
                          {" "}
                          Instant GC Log Review{" "}
                        </div>
                      </div>
                      <p>
                        No registration, downloads, or installations necessary.
                        Upload the GC log file and promptly review the report{" "}
                      </p>
                    </li>
                    <li className="py-3">
                      <div className="feature-number  mb-2 d-flex lineboldicon">
                        <div className="feature-icon  pb-5 rounded-custom bg-danger iconspaceright">
                          <img src="/jmo/Streamlined-GC-Logging.svg" alt="icon" style={{width:"46%" }}  />
                        </div>
                        <div className="featureicon">
                          Streamlined GC Logging{" "}
                        </div>
                      </div>
                      <p>
                        Unified JVM logging, including -Xlog:gc, GCeasy provides
                        seamless support for comprehensive GC logging{" "}
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JmoFeatures;
