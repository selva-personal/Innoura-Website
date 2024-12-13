import React from "react";
// import Image from "next/image";

const FaqCP = () => {
  return (
    <section className="faq-section ptb-120 bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-10 col-lg-6">
            <div className="section-heading text-center">
              <h4 className="h5 text-primary">FAQ</h4>
              <h2 style={{ fontSize: "45px", whiteSpace: "nowrap" }}>
                Frequently Asked Questions
              </h2>
              <p>
                Have questions? Our FAQ section provides clear answers to common
                inquiries, helping you understand our services and support
                better.{" "}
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
                  What types of inefficiencies and bottlenecks can continuous
                  profiling identify in real time?
                </h5>
                <p>
                  Continuous profiling can identify various inefficiencies,
                  including slow database queries, excessive CPU usage, memory
                  leaks, and inefficient algorithm implementations.
                </p>
              </div>
              <div className="faq-item mb-5">
                <h5>
                  <span className="h3 text-primary me-2">2.</span>
                  Are there any security or privacy concerns associated with
                  continuous profiling?
                </h5>
                <p>
                  Continuous profiling tools should adhere to security best
                  practices and regulations to mitigate security risks and
                  ensure data privacy. Data collected should be anonymized and
                  encrypted whenever possible.{" "}
                </p>
              </div>
              <div className="faq-item">
                <h5>
                  <span className="h3 text-primary me-2">3.</span>
                  How often does continuous profiling collect performance data
                  from production systems?
                </h5>
                <p>
                  {" "}
                  Continuous profiling collects performance data continuously or
                  at regular intervals, ensuring up-to-date insights into
                  application behavior.
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="text-center mt-4 mt-lg-0 mt-md-0">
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
  );
};

export default FaqCP;
