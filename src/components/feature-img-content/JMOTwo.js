// import SectionTitle from "@components/common/SectionTitle";
import Link from "next/link";
import React from "react";
import SectionTitle from "@components/common/SectionTitle";

export default function JMOTwo() {
  return (
    <section className="payment-feature-img pt-200">
      {/* <div className="col-lg-12 col-md-12" style={{ textAlign: "center" }}>
        <SectionTitle
          subtitle="" 
          title={
            <span>
              Check Our {" "}
              <span style={{ color: "#fd035a" }}>JMO's</span>
            </span>
          }
        />
      </div>
      <br /> */}
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-7">
            <div className="payment-feature-img-right text-center position-relative mt-5 mt-lg-0">
              <img
                style={{ borderRadius: "20px" }}
                src="/java-memory-optimizer.jpeg"
                className="img-fluid"
                alt="java-memory-optimizer"
              />
            </div>
          </div>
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
                      JMO{" "}
                    </span>{" "}
                  </span>
                }
              />
              <h3 className="mb-4 fs-2">
                Advanced Memory Management Using AI-GC Analyzer
              </h3>
              <p className="mb-4">
                {`Optimize Java application performance effortlessly with JMO's
                AI-driven insights and tailored heap settings. Streamline GC
                analysis, automate log reviews, and enhance memory management
                for improved speed and developer productivity. Your ultimate
                DevOps companion!`}
              </p>
              <Link href="/java-memory-optimizer">
                <div className="btn rounded-pill bg-orange me-3">
                  Get Started
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
