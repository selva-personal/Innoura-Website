import React from "react";

const OurContProfiling = () => {
  return (
    <section className="mk-sass-platform bg-white pt-120 pt-xl-0">
      <div className="container">
        <div className="row align-items-center justify-content-between">
          <div className="col-xl-5">
            <div className="mk-sass-content">
              {/* <span className="mk-subtitle mb-3 fw-bold">
                Trusted Expertise
              </span> */}
              <div>
                <span className="span-arrow" style={{ color: "#ff3951" }}>
                  Trusted Expertise
                </span>
                <img src="/arro-right.svg" className="img-fluid" alt="arrow" />
              </div>
              <h3 className="mk-heading lh-lg mb-3 fs-2">
                Partner with Performance Management Experts!
              </h3>
              <p className="mb-0">
                Our team consists of industry veterans who understand the
                nuances of application performance management. Partner with
                experts who are as invested in your success as you are. Ready to
                Elevate Your Application Performance? Explore Innoura&apos;s
                continuous profiling solutions today and discover how you can
                transform data into actionable insights for unparalleled
                application performance.
              </p>
              <a href="about" className="btn rounded-pill bg-orange me-3 mt-4">
                Know More
              </a>
            </div>
            <br />
          </div>
          <div className="col-xl-6">
            <div className="mk-sass-dashboard mt-4 mt-xl-0">
              <img
                style={{ borderRadius: "20px" }}
                src="/marketing/partner-with-performance-management-expert.jpeg"
                alt="partner-with-performance-management-expert"
                className="img-fluid"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurContProfiling;
