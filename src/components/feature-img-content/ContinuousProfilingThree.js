import Link from "next/link";
import React from "react";
// import SectionTitle from "@components/common/SectionTitle";

export default function ContinuousProfilingThree() {
  return (
    <section className="payment-feature-img pt-100">
      <div className="container">
        <div className="row align-items-center">
          {/* Image Section */}
          <div className="col-12 col-lg-7 text-center text-lg-start order-1 order-lg-2">
            <div className="payment-feature-img-right position-relative">
              <img
                style={{ borderRadius: "20px", maxWidth: "100%" }}
                src="/continous-profiling.png"
                className="img-fluid"
                alt="continous-profiling"
              />
            </div>
            <br />
          </div>

          {/* Content Section */}
          <div className="col-12 col-lg-5 text-center text-lg-start mb-5 mb-lg-0 order-2 order-lg-1">
            <div className="payment-feature-img-left">
              <br />
              {/* <SectionTitle
                subtitle=""
                title={
                  <span>
                    <span
                      style={{
                        color: "#fff",
                        background: "#076b81",
                        fontSize: "24px",
                        padding: "11px 24px",
                        borderRadius: "50px",
                        display: "inline-block",
                      }}
                    >
                      Continous Profiling
                    </span>
                  </span>
                }
              /> */}
              <h3
                style={{
                  color: "#FD035A",
                  fontWeight: "700",
                  fontSize: "40px",
                  textShadow: "2px 2px 2px rgba(0, 0, 0, 0.3)",
                }}
              >
                Continous Profiling
              </h3>
              <h4 className="mb-4 fs-2">
                <span className="" style={{ fontSize: "30px" }}>
                  Optimize applications with real-time performance data
                </span>
              </h4>
              <p className="mb-4">
                {`Enhance app performance with Innoura's Continuous Profiling,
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
          <br />
        </div>
      </div>
    </section>
  );
}
