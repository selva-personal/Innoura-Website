import React, { useState } from "react";
const HighlightsJmo = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const handleMouseEnter = (cardIndex) => {
    setHoveredCard(cardIndex);
  };

  const handleMouseLeave = () => {
    setHoveredCard(null);
  };

  return (
    <section className="mk-about-section bg-white pt-60 pb-20">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-7">
            <div className="mk-title text-center">
              {/* <div className="">
                <span
                  className="span-arrow"
                  style={{
                    color: "#ff3951",
                    fontWeight: "600",
                    fontSize: "20px",
                  }}
                >
                  Why Choose Us
                </span>
                <img src="/arro-right.svg" className="img-fluid" alt="arrow" />
              </div> */}
              <h2 className="mt-3 mb-0 mk-heading" style={{ fontSize: "45px" }}>
                Boosting App Performance by{" "}
                <span className="text-pink">Automated Memory Management</span>
              </h2>
            </div>
          </div>
        </div>
        <div className="mt-5 position-relative mk-sf-bottom">
          <div className="row justify-content-center g-4">
            <div className="col-xl-4 col-lg-6">
              <div className="mk-sf-item bg-white">
                <span className="icon-wrapper d-inline-flex align-items-center justify-content-center rounded">
                  <img src="/icons/mk-1.png" alt="mk-1" className="img-fluid" />
                </span>
                <h4 className="mk-heading mb-3 mt-4"> Memory Management</h4>
                <p className="mb-0">
                  Garbage collection tools automate memory management,
                  preventing memory leaks and optimizing memory usage within
                  applications.{" "}
                </p>
              </div>
            </div>
            <div className="col-xl-4 col-lg-6">
              <div className="mk-sf-item bg-white">
                <span className="icon-wrapper d-inline-flex align-items-center justify-content-center rounded warning-bg">
                  <img src="/icons/mk-2.png" alt="mk" className="img-fluid" />
                </span>
                <h4 className="mk-heading mb-3 mt-4">
                  Performance Optimization
                </h4>
                <p className="mb-0">
                  Boosting app speed, they reclaim unused memory, minimizing
                  pauses from manual memory management.{" "}
                </p>
              </div>
            </div>
            <div className="col-xl-4 col-lg-6">
              <div className="mk-sf-item bg-white">
                <span className="icon-wrapper d-inline-flex align-items-center justify-content-center rounded mk-primary">
                  <img src="/icons/mk-3.png" alt="mk-3" className="img-fluid" />
                </span>
                <h4 className="mk-heading mb-3 mt-4">Developer Productivity</h4>
                <p className="mb-0">
                  Frees developers from manual memory management, letting them
                  focus on coding instead of memory handling.{" "}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section
        className="feature-section"
        style={{ marginBottom: "100px", marginTop: "100px" }}
      >
        <div className="container-fluid">
          <div
            className="feature-container mx-xl-5 position-relative rounded-custom"
            style={{
              backgroundColor: "#dbdeff",
              paddingTop: "20px",
              paddingBottom: "20px",
            }}
          >
            <img
              src="/jmo/jmo-bacground.jpg"
              alt="feature-bg"
              className="feature-bg-mockup position-absolute w-100 h-100 left-0 right-0 top-0 bottom-0 rounded-custom"
            />
            <div className="container">
              <div className="row justify-content-center">
                <div className="col-md-10 col-lg-6">
                  <div className="section-heading text-center">
                    <h4 className="h5 text-primary">Process</h4>
                    <h2 style={{ fontSize: "40px" }}>Implement Java GC Logs</h2>
                    <p style={{ color: "black" }}>
                      Initiate GC logging effortlessly to analyze JVM memory
                      behavior and optimize garbage collection for improved
                      application performance{" "}
                    </p>
                  </div>
                </div>
              </div>
              <div className="row d-flex align-items-center">
                {/* First card with hover logic */}
                <div
                  className="col-md-6 col-lg-3"
                  onMouseEnter={() => handleMouseEnter(1)}
                  onMouseLeave={handleMouseLeave}
                >
                  <div
                    style={{
                      background:
                        hoveredCard === 1 ||
                        (hoveredCard === null && !hoveredCard)
                          ? "white"
                          : "none",
                    }}
                    className="process-card text-center px-4 py-lg-4 py-4 rounded-custom shadow-hover mt-5 mb-lg-0 hovercolor"
                  >
                    <div
                      className="process-icon rounded-custom p-3"
                      style={{
                        border: "1px solid rgb(138 138 138)",
                        background: "#E0F7FA",
                      }}
                    >
                      <span
                        className="h2 mb-0 fw-bold numClr"
                        style={{ color: "black" }}
                      >
                        1
                      </span>
                    </div>

                    <h3
                      className="h3 fs-4"
                      //  style={{fontSize:"30px"}}
                    >
                      Activate GC Logging
                    </h3>
                    <p className={``}>
                      <span
                        className=""
                        style={{ color: "black", fontSize: "15px" }}
                      >
                        Activate GC logging by specifying the appropriate Java
                        memory arguments: For Java versions up to 8:
                        -XX:+PrintGCDetails -Xloggc:&lt;GC-log-file-path&gt; For
                        Java 9 and later:
                        -Xlog:gc*:file=&lt;gc-log-file-path&gt;
                      </span>
                    </p>
                  </div>
                </div>

                {/* Second card with hover logic */}
                <div
                  className="dots-line first"
                  style={{ marginLeft: "-24px" }}
                ></div>
                <div
                  className="col-md-6 col-lg-3"
                  onMouseEnter={() => handleMouseEnter(2)}
                  onMouseLeave={handleMouseLeave}
                >
                  <div
                    style={{
                      background: hoveredCard === 2 ? "white" : "none",
                    }}
                    className="process-card text-center px-4 py-lg-5 py-3 rounded-custom shadow-hover mb-2 mb-lg-0 hovercolor"
                  >
                    <div
                      className="process-icon rounded-custom p-3"
                      style={{
                        border: "1px solid rgb(138 138 138)",
                        background: "#E0F7FA",
                      }}
                    >
                      <span
                        className="h2 mb-0 fw-bold numClr"
                        style={{ color: "black" }}
                      >
                        2
                      </span>
                    </div>
                    <h3
                      className="h3 fs-4"
                      // style={{fontSize:"30px"}}
                    >
                      Transfer GC Logs to GCeasy
                    </h3>
                    <p className="" style={{ marginBottom: "67px" }}>
                      <span className="" style={{ color: "black" }}>
                        Transfer the generated GC logs to GCeasy and instantly
                        access top-tier GC reports.
                      </span>
                    </p>
                  </div>
                </div>

                {/* Third card with hover logic */}
                <div className="dots-line first "></div>
                <div
                  className="col-md-6 col-lg-3"
                  onMouseEnter={() => handleMouseEnter(3)}
                  onMouseLeave={handleMouseLeave}
                >
                  <div
                    style={{
                      background: hoveredCard === 3 ? "white" : "none",
                    }}
                    className="process-card text-center px-4 py-lg-5 py-3 rounded-custom shadow-hover mb-2 mb-lg-0 hovercolor"
                  >
                    <div
                      className="process-icon rounded-custom p-3"
                      style={{
                        border: "1px solid rgb(138 138 138)",
                        background: "#E0F7FA",
                      }}
                    >
                      <span
                        className="h2 mb-0 fw-bold numClr"
                        style={{ color: "black" }}
                      >
                        3
                      </span>
                    </div>
                    <h3
                      className="h3 fs-4"
                      // style={{fontSize:"30px"}}
                    >
                      Employ JMO
                    </h3>
                    <p
                      className="mt-4"
                      style={{ marginBottom: "67px", color: "gray !important" }}
                    >
                      <span className="" style={{ color: "black" }}>
                        For proactive analysis of numerous JVMs&apos; GC logs,
                        utilize our JMO tool.
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
};

export default HighlightsJmo;
