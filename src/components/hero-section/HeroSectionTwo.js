import React from "react";
import Link from "next/link";

const HeroSectionTwo = () => {
  const handleScroll = (e) => {
    e.preventDefault();
    const section = document.getElementById("meet-team-contact");
    const offset = 200;
    const yOffset =
      section.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top: yOffset, behavior: "smooth" });
  };
  return (
    <section
      className="about-header-section ptb-120 position-relative overflow-hidden bg-dark"
      style={{
        background: "url('/page-header-bg.svg')no-repeat center right",
      }}
    >
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="section-heading-wrap d-flex justify-content-between z-5 position-relative">
              <div className="about-content-left">
                <div className="about-info mb-5">
                  <h1 className="fw-bold display-5">
                    Grow your Business & Customer Satisfaction with Innoura
                  </h1>
                  <p className="lead">
                    Dynamically disintermediate technically sound technologies
                    with compelling quality vectors error-free communities.{" "}
                  </p>
                  {/* <Link href="/career">
                    <div className="btn btn-primary mt-4 me-3">Open Positions</div>
                  </Link> */}
                  <Link
                    href="#meet-team-contact"
                    className="tracking-wider"
                    onClick={handleScroll}
                  >
                    <div className="btn btn-soft-primary mt-4">
                      Meet Our Team
                    </div>
                  </Link>
                </div>
                <img
                  src="/about/about-img-1.jpg"
                  alt="about"
                  className="img-fluid about-img-first mt-5 rounded-custom shadow"
                />
              </div>
              <div className="about-content-right">
                <img
                  src="/about/about-img-2.jpg"
                  alt="about"
                  className="img-fluid mb-5 rounded-custom shadow"
                />
                <img
                  src="/about/about-img-3.jpg"
                  alt="about"
                  className="rounded-custom about-img-last shadow"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white position-absolute bottom-0 h-25 bottom-0 left-0 right-0 z-2 py-5"></div>
    </section>
  );
};

export default HeroSectionTwo;
