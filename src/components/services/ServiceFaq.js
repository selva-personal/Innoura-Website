// import { service_faq } from "@utils/data";
// import Image from "next/image";

import React from "react";

export default function ServiceFAQ() {
  // const content = service_faq?.find((x) => x.key === service);
  return (
    // <section className="faq-section ptb-120 bg-light">
    //   <div className="container">
    //     <div className="row justify-content-center">
    //       <div className="col-md-10 col-lg-6">
    //         <div className="section-heading text-center">
    //           <h4 className="h5 text-primary">FAQ</h4>
    //           <h2>Frequently Asked Questions</h2>
    //           <p>
    //             Conveniently mesh cooperative services via magnetic outsourcing.
    //             Dynamically grow value whereas accurate e-commerce vectors.{" "}
    //           </p>
    //         </div>
    //       </div>
    //     </div>
    //     <div className="row align-items-center justify-content-between">
    //       <div className="col-lg-5 col-12">
    //         <div className="faq-wrapper">
    //           {content?.questions?.map((x, i) => {
    //             return (
    //               <div className="faq-item mb-5">
    //                 <h5>
    //                   <span className="h3 text-primary me-2">{i + 1}</span> {x.question}
    //                 </h5>
    //                 <p>
    //                  {x.answer}
    //                 </p>
    //               </div>
    //             );
    //           })}
    //         </div>
    //       </div>
    //       <div className="col-lg-6">
    //         <div className="text-center mt-4 mt-lg-0 mt-md-0">
    //           <Image
    //             width={636}
    //             height={522}
    //             src="/faq.svg"
    //             alt="faq"
    //             className="img-fluid"
    //           />
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </section>
    <section className="cyber-faq pt-90 pb-60">
      {/* <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-12 col-lg-6">
            <div className="section-heading text-center mb-5">
              <h5 className="h6 text-primary">FAQ</h5>
              <h2>Frequently Asked Questions?</h2>
              <p>
                Completely whiteboard top-line channels and fully tested value.
                Competently generate testing procedures before visionary
                maintainable growth strategies for maintainable.
              </p>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-6 col-md-12">
            <div className="cyber-faq-wrapper">
              <div className="accordion faq-accordion" id="accordionExample">
                {content?.questions?.map((x, i) => {
                  return (
                    <div
                      className={
                        i === 0
                          ? "accordion-item border border-2 rounded active"
                          : "accordion-item border border-2 rounded"
                      }
                      key={i}
                    >
                      <h5 className="accordion-header" id={`faq-${i}`}>
                        <button
                          className={
                            i === 0
                              ? "accordion-button"
                              : "accordion-button collapsed"
                          }
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target={`#collapse-${i}`}
                          aria-expanded="true"
                        >
                          {x.question}
                        </button>
                      </h5>
                      <div
                        id={`collapse-${i}`}
                        className={
                          i === 0
                            ? "accordion-collapse collapse show"
                            : "accordion-collapse collapse"
                        }
                        aria-labelledby={`faq-${i}`}
                        data-bs-parent="#accordionExample"
                      >
                        <div className="accordion-body">{x.answer}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="cyber-faq-img text-lg-center mt-5 mt-lg-0 0">
              <img
                src="/service/questions.png"
                alt="cyber security"
                className="img-fluid"
                width={562}
                height={450}
              />
            </div>
          </div>
        </div>
      </div> */}
      <section className="faq-section  bg-light">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-10 col-lg-6">
              <div className="section-heading text-center">
                <br />
                <div className="mt-5">
                  <h4 className="h5 text-primary mt-5">FAQ</h4>
                </div>
                <h2>
                  <span className="" style={{ fontSize: "44px" }}>
                    Frequently Asked Questions
                  </span>
                </h2>
                <p>
                  Have questions? Our FAQ section provides clear answers to
                  common inquiries, helping you understand our services and
                  support better.{" "}
                </p>
              </div>
            </div>
          </div>
          <div className="row align-items-center justify-content-between">
            <div className="col-lg-5 col-12">
              <div className="faq-wrapper">
                <div className="faq-item mb-5">
                  <h5>
                    <span className="h3 text-primary me-2">1.</span>
                    Why is performance engineering important for software
                    development?
                  </h5>
                  <p>
                    Performance engineering is crucial because it helps identify
                    and address performance issues early in the development
                    cycle, ensuring that applications meet user expectations for
                    speed, reliability, and scalability.
                  </p>
                </div>
                <div className="faq-item mb-5">
                  <h5>
                    <span className="h3 text-primary me-2">2.</span>
                    What are the key components of performance engineering?
                  </h5>
                  <p>
                    The key components of performance engineering include
                    performance testing, profiling, monitoring, and
                    optimization. These activities aim to assess, analyze, and
                    enhance the performance of software applications.{" "}
                  </p>
                </div>
                <div className="faq-item mb-5">
                  <h5>
                    <span className="h3 text-primary me-2">3.</span>
                    What significance does performance engineering hold for a
                    website?
                  </h5>
                  <p>
                    Performance engineering is crucial for websites as it
                    directly influences user experience and business outcomes.
                    Optimal performance ensures fast loading times, responsive
                    interactions, and efficient handling of traffic, leading to
                    higher engagement and conversions.{" "}
                  </p>
                </div>
                <div className="faq-item">
                  <h5>
                    <span className="h3 text-primary me-2">4.</span>
                    How does performance engineering differ from traditional
                    testing methods?
                  </h5>
                  <p>
                    {" "}
                    Performance engineering goes beyond traditional testing
                    methods by focusing on the overall performance of an
                    application under various load conditions. It involves
                    proactive measures to optimize performance rather than just
                    detecting and fixing bugs.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="text-center mt-4 mt-lg-0 mt-md-0">
                {/* Home FAQ */}
                <img
                  width={636}
                  height={522}
                  src="/faq.png"
                  alt="faq"
                  className="img-fluid"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
