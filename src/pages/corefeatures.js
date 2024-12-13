import React from "react";

import SectionTitle from "../components/common/SectionTitle";
import styles from "./style.module.css";

const CoreFeatures = () => {
  return (
    <section className="feature-promo ptb-100 bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-10">
            <br />
            <br />
            <SectionTitle
              classNam="text-center"
              title={
                <>
                  <span
                    style={{
                      fontSize: "45px",
                      fontWeight: "bold",
                      whiteSpace: "nowrap",
                    }}
                  >
                    With all the Features You Need
                  </span>
                </>
              }
              description="Credibly grow premier ideas rather than bricks-and-clicks strategic theme areas distributed for stand-alone web-readiness."
            />
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-4 col-md-6">
            <div
              className={`single-feature-promo  p-3 text-center mt-4 ${styles.zoomImage}`}
              style={{
                borderRadius: "6px",
                backgroundColor: "#fff",
                boxShadow: "0 30px 70px 0 rgba(0,15,56,.1)",
              }}
            >
              <div className={`feature-icon icon-center1 pb-5 rounded-custom`}>
                {/* <RiStackLine className="text-white fa-2x" /> */}
                <img
                  className={`${styles.zoomImage}`}
                  src="/capacity-planning-features-2.png"
                  alt="capacity-planning-features-2"
                  style={{ width: "70%" }}
                />
              </div>

              <div className="feature-info-wrap">
                <h3 className="h5">Capacity Planning</h3>
                <p>
                  Evaluating infrastructure needs based on<br></br> projected
                  traffic patterns.{" "}
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div
              className={`single-feature-promo  p-3 text-center mt-4 ${styles.zoomImage}`}
              style={{
                borderRadius: "6px",
                backgroundColor: "#fff",
                boxShadow: "0 30px 70px 0 rgba(0,15,56,.1)",
              }}
            >
              <div className="feature-icon icon-center1 pb-5 rounded-custom ">
                {/* <RiStackLine className="text-white fa-2x" /> */}
                <img
                  className={`${styles.zoomImage}`}
                  src="/load-testing.png"
                  alt="load-testing"
                  style={{ width: "70%" }}
                />
              </div>
              <div className="feature-info-wrap">
                <h3 className="h5">Load Testing</h3>
                <p>
                  Simulating real-world loads to test systems<br></br> under
                  high traffic.{" "}
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div
              className={`single-feature-promo  p-3 text-center mt-4 ${styles.zoomImage}`}
              style={{
                borderRadius: "6px",
                backgroundColor: "#fff",
                boxShadow: "0 30px 70px 0 rgba(0,15,56,.1)",
              }}
            >
              <div className="feature-icon icon-center1 pb-5 rounded-custom ">
                {/* <RiStackLine className="text-white fa-2x" /> */}
                <img
                  className={`${styles.zoomImage}`}
                  src="/service/performance-monitoring.png"
                  alt="performance-monitoring"
                  style={{ width: "70%" }}
                />
              </div>
              <div className="feature-info-wrap">
                <h3 className="h5">Performance Monitoring</h3>
                <p>
                  Ongoing analysis of system performance<br></br> to ensure
                  optimal operation.{" "}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-4 col-md-6">
            <div
              className={`single-feature-promo  p-3 text-center mt-4 ${styles.zoomImage}`}
              style={{
                borderRadius: "6px",
                backgroundColor: "#fff",
                boxShadow: "0 30px 70px 0 rgba(0,15,56,.1)",
              }}
            >
              <div className="feature-icon icon-center1 pb-5 rounded-custom ">
                {/* <RiStackLine className="text-white fa-2x" /> */}
                <img
                  className={`${styles.zoomImage}`}
                  src="/performance-optimization-features-2.png"
                  alt="performance-optimization-features-2"
                  style={{ width: "70%" }}
                />
              </div>
              <div className="feature-info-wrap">
                <h3 className="h5">Performance optimization</h3>
                <p>
                  Optimizing systems to boost speed, efficiency, performance,
                  and overall effectiveness.{" "}
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div
              className={`single-feature-promo  p-3 text-center mt-4 ${styles.zoomImage}`}
              style={{
                borderRadius: "6px",
                backgroundColor: "#fff",
                boxShadow: "0 30px 70px 0 rgba(0,15,56,.1)",
              }}
            >
              <div className="feature-icon icon-center1 pb-5 rounded-custom ">
                {/* <RiStackLine className="text-white fa-2x" /> */}
                <img
                  className={`${styles.zoomImage}`}
                  src="/service/scalability-solutions.png"
                  alt="scalability-solutions"
                  style={{ width: "70%" }}
                />
              </div>
              <div className="feature-info-wrap">
                <h3 className="h5">Scalability Solutions</h3>
                <p>
                  Designing systems to scale seamlessly with increased demand.{" "}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoreFeatures;
