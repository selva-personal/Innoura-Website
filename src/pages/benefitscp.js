import React from "react";
import Link from "next/link";

export default function BenifitsContProfiling() {
  const handleScroll = (e) => {
    e.preventDefault();
    const section = document.getElementById("digi-contact");
    const offset = 200;
    const yOffset =
      section.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top: yOffset, behavior: "smooth" });
  };
  return (
    <section className="game-services ptb-100">
      <div className="game-service-bg pt-60 pb-60">
        <div className="container">
          <div className="row  align-items-center">
            <div className="col-lg-5 col-md-8">
              <div className="section-title mb-5 mb-lg-0">
                <h2 className="text-white mb-4" style={{ fontSize: "45px" }}>
                  Why Choose Innoura for Continuous Profiling?
                </h2>
                <p className="m-0 text-off-white">
                  Innoura&apos;s continuous profiling anticipates issues,
                  optimizing applications for smoother performance and happier
                  users, reducing costs.
                </p>
                <Link
                  href="#digi-contact"
                  className="tracking-wider"
                  onClick={handleScroll}
                >
                  <div className="btn rounded-pill bg-orange me-3 mt-5">
                    Talk to an Expert
                  </div>
                </Link>
              </div>
            </div>
            <div className="col-lg-7 col-md-12">
              <div className="game-service-right">
                <div className="row">
                  <div className="col-lg-6">
                    <div className="row mb--200">
                      <div className="col-lg-12 col-md-6">
                        <div className="game-service-wrapper mb-4">
                          <div
                            className="game-service-icon mb-2"
                            style={{ backgroundColor: "#ff3951" }}
                          >
                            <img
                              src="/cont-profile/proactive-performance-management.png"
                              alt="proactive-performance-management"
                              style={{ width: "70%" }}
                            />
                          </div>
                          <h4 className="h5 text-white fw-medium m-0 py-3">
                            Proactive Performance Management
                          </h4>
                          <p className="m-0 text-off-white">
                            With Innoura&apos;s continuous profiling, anticipate
                            performance issues before they affect your users.
                            Stay ahead with proactive optimizations that keep
                            your applications running smoothly under any load
                          </p>
                        </div>
                      </div>
                      <div className="col-lg-12 col-md-6">
                        <div className="game-service-wrapper mb-4">
                          <div
                            className="game-service-icon mb-2"
                            style={{ backgroundColor: "#3951ff" }}
                          >
                            <img
                              src="/cont-profile/cost-efficiency.png"
                              alt="cost-efficiency"
                              style={{ width: "70%" }}
                            />
                          </div>
                          <h4 className="h5 text-white fw-medium m-0 py-3">
                            Cost Efficiency
                          </h4>
                          <p className="m-0 text-off-white">
                            Reduce operational costs by pinpointing unnecessary
                            resource consumption. Optimize your application to
                            use less, saving on infrastructure costs without
                            compromising performance
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="row mt--200">
                      <div className="col-lg-12 col-md-6">
                        <div className="game-service-wrapper mb-4">
                          <div
                            className="game-service-icon mb-2"
                            style={{ backgroundColor: "#7139ff" }}
                          >
                            <img
                              src="/cont-profile/enhanced-user-experience.png"
                              alt="enhanced-user-experience"
                              style={{ width: "70%" }}
                            />
                          </div>
                          <h4 className="h5 text-white fw-medium m-0 py-3">
                            Enhanced User Experience
                          </h4>
                          <p className="m-0 text-off-white">
                            Faster, more responsive applications mean happier
                            users. By optimizing your application with our
                            continuous profiling tools, improve response times
                            and overall user satisfaction{" "}
                          </p>
                        </div>
                      </div>
                      <div className="col-lg-12 col-md-6">
                        <div className="game-service-wrapper mb-4">
                          <div
                            className="game-service-icon mb-2"
                            style={{ backgroundColor: "#fffe00b3" }}
                          >
                            <img
                              src="/cont-profile/innovative-tech.png"
                              alt="icon"
                              style={{ width: "70%" }}
                            />
                          </div>
                          <h4 className="h5 text-white fw-medium m-0 py-3">
                            Innovative Technology
                          </h4>
                          <p className="m-0 text-off-white">
                            At Innoura, we utilize the latest in profiling
                            technologies and methodologies, ensuring you have
                            the most advanced tools at your disposal{" "}
                          </p>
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
}
