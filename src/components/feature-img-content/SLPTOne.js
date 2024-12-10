import Link from "next/link";
import React from "react";
import SectionTitle from "@components/common/SectionTitle";
// import styles from "./style.module.css";
export default function SLPTOne() {
  return (
    <section className="payment-feature-img pt-80">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-5 order-lg-1 order-2 text-center text-lg-start">
            <br />
            <SectionTitle
              title={
                <span>
                  <span
                    style={{
                      color: "#fff",
                      background: "#076b81",
                      fontSize: "24px",
                      padding: "11px 24px",
                      borderRadius: "50px",
                    }}
                  >
                    SLPT
                  </span>
                </span>
                // <span>
                //   <span className={`${styles.badge} ${styles.gradientBadge}`}>
                //     <span className={styles.shineEffect} />
                //     <span>{"SLPT"}</span>
                //   </span>
                // </span>
              }
            />
            <div className="payment-feature-img-left mb-5 mb-lg-0">
              <h3 className="mb-4 fs-2">
                Advanced Solutions for Continuous Performance Testing
              </h3>
              <p className="mb-4">
                Enhance app performance and user experience while minimizing
                costs with our on-demand SLPT services. Hosted on the Cloud
                Platform, run scalable tests effortlessly with expert guidance
                for seamless operations and improved application quality.
              </p>
              <div className="col-12 mt-4">
                <Link href="/shift-left-perf-testing">
                  <div className="btn rounded-pill bg-orange me-3">
                    Get Started
                  </div>
                </Link>
              </div>
            </div>
          </div>
          <div className="col-lg-7 order-lg-2 order-1 text-center">
            <div className="payment-feature-img-right text-center position-relative mt-5 mt-lg-0">
              <img
                style={{ borderRadius: "20px" }}
                src="/shift-left-perf-testing.png"
                className="img-fluid"
                alt="shift-left-perf-testing"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
