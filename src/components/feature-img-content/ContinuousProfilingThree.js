// import SectionTitle from "@components/common/SectionTitle";
import Link from "next/link";
import React from "react";
import SectionTitle from "@components/common/SectionTitle";

export default function ContinuousProfilingThree() {
  return (
    <section className="payment-feature-img pt-200">
      {/* <div className="col-lg-12 col-md-12" style={{ textAlign: "center" }}>
        <SectionTitle
          subtitle=""
          title={
            <span>
              Check Our{" "}
              <span style={{ color: "#fd035a" }}>Continuous Profiling</span>
            </span>
          }
        />
      </div>
      <br /> */}
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-5">
            <div className="payment-feature-img-left mb-5 mb-lg-0">
              <SectionTitle
                subtitle=""
                title={
                  <span>
                    {" "}
                    <span
                      style={{
                        color: "#007aff",
                        background: "black",
                        fontSize: "24px",
                        padding: "11px 24px",
                        borderRadius: "50px",
                      }}
                    >
                      {" "}
                      Continous Profiling{" "}
                    </span>{" "}
                  </span>
                }
              />
              <h3 className="mb-4 fs-2">
                Optimize applications with real-time performance data
              </h3>
              <p className="mb-4">
                {`  Enhance app performance with Innoura's Continuous Profiling,
                which uncovers inefficiencies and supports quick, informed
                decisions. Gain real-time insights into CPU, memory, and I/O
                operations for optimized applications and improved user
                satisfaction.`}
              </p>
              <Link href="/continuous-profiling">
                <div className="btn rounded-pill bg-orange me-3">
                  Get Started
                </div>
              </Link>
            </div>
          </div>
          <div className="col-lg-7">
            <div className="payment-feature-img-right text-center position-relative mt-5 mt-lg-0">
              <img
                style={{ borderRadius: "20px" }}
                src="/continous-profiling.png"
                className="img-fluid"
                alt="continous-profiling"
              />
            </div>
          </div>
        </div>
      </div>
      <br />
    </section>
  );
}
