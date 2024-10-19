/* eslint-disable @next/next/no-img-element */
// import React, { useState } from "react";
// import Link from "next/link";

// import ModalVideo from "react-modal-video";

const WhatContProfiling = () => {
  // const [isOpen, setOpen] = useState(false);
  return (
    <section
      className="hero-section  text-white bg-gradient"
      style={{
        background: "url('/hero-dot-bg.png')no-repeat center right",
        padding: "0px 0px 60px 0px",
      }}
    >
      {/* <ModalVideo
        channel="youtube"
        isOpen={isOpen}
        videoId="hAP2QF--2Dg"
        onClose={() => setOpen(false)}
      /> */}
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 col-md-10">
            <div className="hero-content-wrap mt-5 mt-lg-0 mt-xl-0">
              <h1 className="" style={{fontSize:"71px", color:"#FF6439"
              }}>
              Continuous Profiling{" "}
              </h1>
              <h3 className="mt-5">
                <span className="" style={{ color: "#2465ff" }}>
                  Optimize applications
                </span>{" "}
                with real-time performance data
              </h3>
              <p className="lead">
                Continuous Profiling refines app performance by uncovering
                inefficiencies, supporting quick, informed decisions, with
                Innoura&apos;s expertise
              </p>
              {/* <div className="action-btns mt-5 align-items-center flex d-sm-flex d-lg-flex d-md-flex">
                <Link href="/contact-us" >
                  <div className="btn btn-primary me-3">Request For Demo</div>
                </Link>
              
              </div> */}
            </div>
          </div>
          <div className="col-lg-6 col-md-8 mt-5">
            <div className="hero-img position-relative circle-shape-images">
              <img
                src="/cont-profile/continous-profiling.png"
                alt="hero img"
                className="img-fluid position-relative z-5"
                style={{
                  borderRadius: "28px",
                  boxShadow: "rgba(0, 0, 0, 0.1) 0px 4px 12px",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatContProfiling;
