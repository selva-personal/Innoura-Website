import SectionTitle from "@components/common/SectionTitle";

import React from "react";
import { BsCodeSlash, BsShieldCheck } from "react-icons/bs";
import { RiStackLine } from "react-icons/ri";

const JmoBenifits = () => {
  return (
    <section className="feature-promo  bg-light" style={{ paddingTop: "30px" }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-10 devopsheading mt-5">
            <SectionTitle
              classNam="text-center"
              title={
                <>
                  <span style={{ fontSize: "45px", whiteSpace: "nowrap" }}>
                    Definitive DevOps Toolbox Addition
                  </span>
                </>
              }
              description={
                <span style={{ fontSize: "15px" }}>
                  Streamline Java GC Analysis with JMO Engineered by Developers–
                  Your Ultimate DevOps Companion
                </span>
              }
            />
          </div>
        </div>

        <div
          className="row justify-content-center"
          style={{ paddingBottom: "30px" }}
        >
          <div className="col-lg-4 col-md-6">
            <div className="single-feature-promo   text-center ">
              <div className="feature-icon icon-center pb-5 rounded-custom bg-primary">
                <RiStackLine className="text-white fa-2x" />
              </div>
              <div className="feature-info-wrap">
                <h3 style={{ fontWeight: "bold" }}>Rapid Memory Diagnosis</h3>
                <p>
                  Simplify GC log analysis with JMO&apos;s innovative machine
                  learning, which promptly identifies memory leaks, long pauses,
                  and performance concerns.
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="single-feature-promo   text-center ">
              <div className="feature-icon icon-center pb-5 rounded-custom bg-danger">
                <BsShieldCheck className="fa-2x text-white" />
              </div>
              <div className="feature-info-wrap">
                <h3 style={{ fontWeight: "bold" }}>
                  Fine-Tune Java GC Instantly
                </h3>
                <p>
                  Empower your application with efficient memory and GC settings
                  tuning, supported by essential performance metrics and GC
                  statistics.{" "}
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="single-feature-promo  text-center ">
              <div className="feature-icon icon-center pb-5 rounded-custom bg-dark">
                <BsCodeSlash className="fa-2x text-white" />
              </div>
              <div className="feature-info-wrap">
                <h3 style={{ fontWeight: "bold" }}>
                  Memory Visualization Tool
                </h3>
                <p>
                  Visualizing expert&apos;s vision in Java. Industry
                  leaders&apos; Java memory modeling insights appear in JMO log
                  analysis reports.{" "}
                </p>
              </div>
            </div>
            <br />
          </div>
          <br />
        </div>
      </div>
    </section>
  );
};

export default JmoBenifits;
