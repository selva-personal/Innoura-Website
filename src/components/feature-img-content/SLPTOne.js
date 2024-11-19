import SectionTitle from "@components/common/SectionTitle";
import Link from "next/link";
import React from "react";

export default function SLPTOne() {
  return (
    <section className="payment-feature-img pt-80">
      <div className="col-lg-12 col-md-12" style={{ textAlign: "center" }}>
        <SectionTitle
          subtitle=""
          title={
            <span>
              Explore Our  <span style={{ color: "#fd035a" }}>Advanced Solutions</span>
            </span>
          }
        />
      </div>
     
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-5">
            <div className="payment-feature-img-left mb-5 mb-lg-0">
              {/*  */}
              <h3 className="mb-4 fs-2" style={{}}>
                Advanced Solutions for Continuous Performance Testing
              </h3>
              <p className="mb-4">
                Enhance app performance and user experience while minimizing
                costs with our on-demand SLPT services. Hosted on the
                Cloud Platform, run scalable tests effortlessly with expert
                guidance for seamless operations and improved application
                quality.
              </p>
              <Link href="/shift-left-perf-testing">
                <div className="btn rounded-pill bg-orange me-3">Get Started</div>
              </Link>
            </div>
          </div>
          <div className="col-lg-7">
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
