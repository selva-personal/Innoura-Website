import Link from "next/link";
import React from "react";
// import SectionTitle from "@components/common/SectionTitle";

export default function JMOTwo() {
  return (
    <section className="payment-feature-img pt-100">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-12 col-md-6 col-lg-7 mb-4 mb-md-0 order-1 order-md-1 text-center text-md-start">
            <div className="position-relative">
              <img
                src="/java-memory-optimizer.jpeg"
                className="img-fluid"
                alt="java-memory-optimizer"
                style={{ borderRadius: "20px", maxWidth: "100%" }}
              />
            </div>
          </div>
          <div className="col-12 col-md-6 col-lg-5 order-2 order-md-2 text-center text-md-start">
            <div className="payment-feature-img-left">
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
                      JMO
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
                JMO
              </h3>
              <h4 className="mb-3 fs-4 fs-md-3 fs-lg-2">
                <span className="" style={{ fontSize: "30px" }}>
                  Advanced Memory Management Using AI-GC Analyzer
                </span>
              </h4>
              <p className="mb-4">
                {`Optimize Java application performance effortlessly with JMO's
                AI-driven insights and tailored heap settings. Streamline GC
                analysis, automate log reviews, and enhance memory management
                for improved speed and developer productivity. Your ultimate
                DevOps companion!`}
              </p>
              <Link href="/java-memory-optimizer">
                <button className="btn rounded-pill bg-orange text-white px-4 py-2">
                  Get Started
                </button>
              </Link>
            </div>
            <br />
          </div>
        </div>
      </div>
    </section>
  );
}
