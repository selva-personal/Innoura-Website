import React from "react";
import styles from "./style.module.css";

export default function SlptBenifitsSeconds() {
  return (
    <section className="digi-services pb-60">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <div className="text-center mb-5">
              <div>
                {/* <span className="span-arrow">Best Digital Agency</span> */}
                {/* <img src="/arro-right.svg" alt="arrow" /> */}
              </div>
              <h2>
                <span
                  className=""
                  style={{ color: "#fd035a", fontSize: "45px" }}
                >
                  {" "}
                  Benefits
                </span>{" "}
                of SLPT
              </h2>
            </div>
          </div>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-6 col-xl-3">
            <div className={`digi-service-single mb-4 mb-xl-0 cardIcon`}>
              <img
                src="/slpt/identify-bottlenecks.png"
                alt="identify-bottlenecks"
                className={`${styles.zoomIcon}`}
                style={{ width: "20%", marginBottom: "25px" }}
              />
              <h3 className="h5">Identify Bottlenecks</h3>
              <p>
                Testing performance and load locates system weaknesses, enabling
                optimization and boosting reliability for improved performance
              </p>
            </div>
          </div>
          <div className="col-lg-6 col-md-6 col-xl-3">
            <div className="digi-service-single mb-4 mb-xl-0">
              <img
                src="/slpt/validate-stability.png"
                alt="validate-stability"
                style={{ width: "20%" }}
              />
              <h3 className="h5">Validate Stability</h3>
              <p>
                Testing confirms system stability under stress, minimizing crash
                or downtime risks by assessing performance under different
                conditions
              </p>
            </div>
          </div>
          <div className="col-lg-6 col-md-6 col-xl-3">
            <div className="digi-service-single mb-4 mb-xl-0">
              <img
                src="/slpt/enhance-scalability.png"
                alt="enhance-scalability"
                style={{ width: "16%" }}
              />
              <h3 className="h5 mt-2"> Enhance Scalability</h3>
              <p>
                Through simulating real-world conditions, testing ensures
                systems can manage higher user loads without performance
                degradation{" "}
              </p>
            </div>
          </div>

          <div className="col-lg-6 col-md-6 col-xl-3">
            <div className="digi-service-single mb-4 mb-xl-0">
              <img
                src="/slpt/improve-user-experience.png"
                alt="improve-user-experience"
                style={{ width: "20%" }}
              />
              <h3 className="h5">Improve User Experience</h3>
              <p>
                By optimizing performance, testing ensures faster response times
                and smoother interactions, leading to a better user experience
              </p>
            </div>
          </div>
        </div>
        <div
          className="row justify-content-center"
          style={{ marginTop: "40px" }}
        >
          <div className="col-lg-6 col-md-6 col-xl-3">
            <div className="digi-service-single mb-4 mb-xl-0">
              <img
                src="/slpt/cost-efficiency.png"
                alt="cost-efficiency"
                style={{
                  width: "20%",
                  marginBottom: "25px",
                  borderRadius: "20px",
                }}
              />
              <h3 className="h5">Cost Efficiency</h3>
              <p>
                Pay for testing as needed, avoiding upfront infrastructure and
                personnel costs, making it cost-effective
              </p>
            </div>
          </div>
          <div className="col-lg-6 col-md-6 col-xl-3">
            <div className="digi-service-single mb-4 mb-xl-0">
              <img
                src="/slpt/quick-adaptation.png"
                alt="quick-adaptation"
                style={{ width: "18%", marginBottom: "28px" }}
              />
              <h3 className="h5">Quick Adaptation</h3>
              <p>
                Quickly assess and optimize systems for market changes like
                product launches or shifts in consumer behavior
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
