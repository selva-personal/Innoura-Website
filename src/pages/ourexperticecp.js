import React from "react";

const OurContProfiling = () => {
  return (
    <section className="mk-sass-platform bg-white pt-120 pt-xl-0">
      <div className="container">
        <div className="row align-items-center justify-content-between">
          <div className="col-xl-5">
            <div className="mk-sass-content">
              <span className="mk-subtitle mb-3 fw-bold">
                Trusted Expertise
              </span>
              <h3 className="mk-heading lh-lg mb-3">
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
              <a href="about-us" className="btn btn-primary mt-3">
                Know More
              </a>
            </div>
            <br />
          </div>
          <div className="col-xl-6">
            <div className="mk-sass-dashboard mt-4 mt-xl-0">
              <img
                style={{borderRadius:"20px"}}
                src="/marketing/partner-with-performance-managemendg-news pt-120 pb-60t-expert.jpeg"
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
