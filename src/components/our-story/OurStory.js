/* eslint-disable @next/next/no-img-element */
import React from "react";
// import Image from "next/image";

const OurStory = () => {
  return (
    <section
      className="our-story-section pt-60 pb-120"
      style={{
        background: "url('/shape/dot-dot-wave-shape.svg')no-repeat left bottom",
      }}
    >
      <div className="container">
        <div className="row justify-content-between">
          <div className="col-lg-6 col-md-12 order-lg-0">
            <div className="section-heading sticky-sidebar">
              <h5 className="h5 text-primary">Our Vision</h5>
              <h2 className="fs-1" style={{ fontSize: "45px" }}>
                Innovative AI Quality Solutions
              </h2>
              <p>
                To be the leading global provider of innovative, cost-effective
                software quality solutions, leveraging AI technology to drive
                excellence through early testing and continuous improvement,
                ensuring our clients deliver flawless software products while
                maximizing their return on investment.{" "}
              </p>
              {/* <div className="mt-4">
                <h6 className="mb-3">We Are Awarded By-</h6>
                <img
                  src="/awards-01.svg"
                  alt="awards"
                  className="me-4 img-fluid"
                />
                <img src="/awards-02.svg" alt="awards" className="img-fluid" />
              </div> */}
              <h4 className="h5 text-primary" style={{ marginTop: "20px" }}>
                Our Mission
              </h4>
              <h2 className="fs-1">Revolutionizing Software Quality with AI</h2>
              <p>
                To revolutionize the software quality assurance industry through
                innovative, AI-driven, cost-effective solutions, early and
                continuous testing, and a relentless commitment to excellence,
                ensuring our clients achieve their software quality goals with
                confidence and financial efficiency.{" "}
              </p>
              {/* <div className="mt-4">
                <h6 className="mb-3">We Are Awarded By-</h6>
                <img
                  src="/awards-01.svg"
                  alt="awards"
                  className="me-4 img-fluid"
                />
                <img src="/awards-02.svg" alt="awards" className="img-fluid" />
              </div> */}
            </div>
          </div>
          <div className="col-lg-5 col-md-12 order-lg-1">
            <div className="story-grid-wrapper position-relative">
              <div className="story-grid rounded-custom bg-dark overflow-hidden position-relative">
                <img
                  src="/about/our-vision.png"
                  alt="our-vision"
                  className="img-fluid position-absolute color-shape-3"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
