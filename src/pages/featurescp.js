/* eslint-disable @next/next/no-img-element */
import React, { useState } from "react";
// import { FaBezierCurve, FaFingerprint } from "react-icons/fa";

import SectionTitle from "../components/common/SectionTitle";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import style from "./style.module.css"; // Import your CSS module

const FeaturesContProfiling = () => {
  const [currentFeature, setCurrentFeature] = useState(1);

  const handlePrevClick = () => {
    if (currentFeature > 1) {
      setCurrentFeature((prevFeature) => prevFeature - 1);
    }
  };

  const handleNextClick = () => {
    if (currentFeature < 3) {
      setCurrentFeature((prevFeature) => prevFeature + 1);
    }
  };

  return (
    <section className="feature-section two-bg-dark-light ptb-120 featuresbottomremove">
      <div className="container">
        <div className="row align-items-center justify-content-between">
          <div className="col-lg-6 col-md-6">
            <div className="image-wrap mb-5 mb-md-0 mb-lg-0 mb-xl-0">
              <img
                src="/cont-profile/comprehensive-profiling.png"
                alt="feature img"
                className="img-fluid shadow rounded-custom"
                style={{ borderRadius: "30px" }}
              />
            </div>
          </div>
          <div className="col-lg-5 col-md-6">
            <div className="digi-nav-control" style={{ marginRight: "100px" }}>
              <span
                className={`swiper-button-prev shadow-sm ${
                  style.swiperButtonPrev
                } ${currentFeature === 1 ? style.disabled : ""}`}
                onClick={handlePrevClick}
              >
                <i className={`arrow-left ${style.arrowIcon}`}>
                  <FiArrowLeft
                    className={currentFeature === 1 ? style.disabledIcon : ""}
                  />
                </i>
              </span>
              <span
                className={`swiper-button-next shadow-sm ${
                  style.swiperButtonNext
                } ${currentFeature === 3 ? style.disabled : ""}`}
                onClick={handleNextClick}
              >
                <i className={` ${style.arrowIcon}`}>
                  <FiArrowRight
                    className={currentFeature === 3 ? style.disabledIcon : ""}
                  />
                </i>
              </span>
            </div>
            {currentFeature === 1 && (
              <div
                className="feature-content-wrap"
                style={{ marginTop: "50px" }}
              >
                <SectionTitle
                  subtitle="Comprehensive Profiling Solutions"
                  title={
                    <>
                      <span style={{ fontSize: "45px" }}>
                        Maximize performance with comprehensive real-time data
                        insights
                      </span>
                    </>
                  }
                  description="Explore CPU metrics, optimize compute-heavy processes, address memory leaks, refine I/O operations, boost performance"
                  leftAlign
                />
                <ul className="list-unstyled mt-5">
                  <li className="d-flex align-items-start mb-4">
                    <div className="icon-box bg-primary rounded me-4">
                      <span className="fas text-white">
                        <img
                          src="/cont-profile/cpu-utilization.png"
                          alt="icons"
                          style={{ width: "70%" }}
                        />
                      </span>
                    </div>
                    <div className="icon-content">
                      <h3 className="h5">CPU Utilization</h3>
                      <p>
                        Dive deep into CPU metrics to understand and optimize
                        compute-heavy processes
                      </p>
                    </div>
                  </li>
                  <li className="d-flex align-items-start mb-4">
                    <div className="icon-box bg-danger rounded me-4">
                      <span className="fas text-white">
                        <img
                          src="/cont-profile/memory-allocation.png"
                          alt="icons"
                          style={{ width: "70%", height: "100%" }}
                        />
                      </span>
                    </div>
                    <div className="icon-content">
                      <h3 className="h5">Memory Allocation</h3>
                      <p>
                        Track down memory leaks and allocation inefficiencies
                        that could be slowing you down
                      </p>
                    </div>
                  </li>
                  <li className="d-flex align-items-start mb-4">
                    <div className="icon-box bg-primary rounded me-4">
                      <span className="fas text-white">
                        <img
                          src="/cont-profile/io-operations.png"
                          alt="icons"
                          style={{ width: "70%" }}
                        />
                      </span>
                    </div>
                    <div className="icon-content">
                      <h3 className="h5">I/O Operations</h3>
                      <p>
                        Get insights into file and network I/O operations that
                        impact your application performance
                      </p>
                    </div>
                  </li>
                  <li className="d-flex align-items-start mb-4">
                    <div className="icon-box bg-danger rounded me-4">
                      <span className="fas text-white">
                        <img
                          src="/cont-profile/real-time.png"
                          alt="icons"
                          style={{ width: "70%", height: "70%" }}
                        />
                      </span>
                    </div>
                    <div className="icon-content">
                      <h3 className="h5">Real-Time Analysis</h3>
                      <p>
                        Our tools provide real-time data, ensuring you have the
                        latest information at your fingertips
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            )}
            {currentFeature === 2 && (
              <div
                className="feature-content-wrap"
                style={{ marginTop: "50px" }}
              >
                <SectionTitle
                  subtitle="Data Visualization"
                  title={
                    <>
                      <span style={{ fontSize: "40px" }}>
                        Interactive visualizations reveal resource-intensive
                        operations and performance metrics
                      </span>
                    </>
                  }
                  description="Visualize profiling data, uncovering resource-intensive operations and performance metrics, and interact for deeper understanding"
                  leftAlign
                />
                <ul className="list-unstyled mt-5">
                  <li className="d-flex align-items-start mb-4">
                    <div className="icon-box bg-primary rounded me-4">
                      <span className="fas text-white">
                        <img
                          src="/cont-profile/Flame-Graphs.png"
                          alt="icons"
                          style={{ width: "70%" }}
                        />
                      </span>
                    </div>
                    <div className="icon-content">
                      <h3 className="h5">Flame Graphs</h3>
                      <p>
                        Visual representations of your profiling data that
                        highlight the most resource-intensive operations
                      </p>
                    </div>
                  </li>
                  <li className="d-flex align-items-start mb-4">
                    <div className="icon-box bg-danger rounded me-4">
                      <span className="fas text-white">
                        <img
                          src="/cont-profile/Interactivedashboards.png"
                          alt="icons"
                          style={{ width: "70%" }}
                        />
                      </span>
                    </div>
                    <div className="icon-content">
                      <h3 className="h5">Interactive Dashboards</h3>
                      <p>
                        Customize and interact with your data to understand
                        complex dependencies and performance metrics
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            )}
            {currentFeature === 3 && (
              <div
                className="feature-content-wrap"
                style={{ marginTop: "50px" }}
              >
                <SectionTitle
                  subtitle="Integration and Support"
                  title="Simplify integration, expert guidance for profiling data optimization"
                  description="
                  Effortlessly integrate with existing setups, leveraging expert assistance to optimize profiling data potential"
                  leftAlign
                />
                <ul className="list-unstyled mt-5">
                  <li className="d-flex align-items-start mb-4">
                    <div className="icon-box bg-primary rounded me-4">
                      <span className="fas text-white">
                        <img
                          src="/cont-profile/seamless-integrations.png"
                          alt="icons"
                          style={{ width: "70%" }}
                        />
                      </span>
                    </div>
                    <div className="icon-content">
                      <h3 className="h5">Seamless Integration</h3>
                      <p>
                        Easy to integrate with your existing development and
                        production environments
                      </p>
                    </div>
                  </li>
                  <li className="d-flex align-items-start mb-4">
                    <div className="icon-box bg-danger rounded me-4">
                      <span className="fas text-white">
                        <img
                          src="/cont-profile/Expertsupport.png"
                          alt="icons"
                          style={{ width: "70%" }}
                        />
                      </span>
                    </div>
                    <div className="icon-content">
                      <h3 className="h5">Expert Support</h3>
                      <p>
                        Our team of experts is always ready to help you maximize
                        the potential of your profiling data
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesContProfiling;
