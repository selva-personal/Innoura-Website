import React from "react";

import { FaBezierCurve, FaCheckCircle } from "react-icons/fa";
import { FiTruck } from "react-icons/fi";
import { GrResources } from "react-icons/gr";
import { RiNodeTree } from "react-icons/ri";
import { BiBarChartAlt } from "react-icons/bi";
import { FaRegThumbsUp } from "react-icons/fa";

const FeatureImgContentTwo = ({ bgWhite }) => {
  return (
    <section
      className={`feature-section-two ptb-120 ${
        bgWhite ? "bg-white" : "bg-light"
      } `}
    >
      <div className="container">
        <div className="row align-items-center justify-content-center">
          {/* <div className="col-lg-6 col-md-12">
            <div className="section-heading">
              <h4 className="h5 text-primary">Our Values</h4>
              <h2>The Core Values that Drive Everything</h2>
              <p>
              Boost productivity, speed time-to-market, and ensure robust performance with streamlined engineering and governance.
              </p>
              <ul className="list-unstyled mt-5">
                <li className="d-flex align-items-start mb-4">
                  <div className="icon-box bg-primary rounded me-4">
                    <span className="fas text-white">
                      <FaBezierCurve className="fa-lg" />
                    </span>
                  </div>
                  <div className="icon-content">
                    <h3 className="h5">Improved Productivity</h3>
                    <p>
                    Achieve up to 30% increase in productivity through accelerator tools, reduced performance testing cycles, and a streamlined engineering process.
                    </p>
                  </div>
                </li>
                <li className="d-flex align-items-start mb-4">
                  <div className="icon-box bg-danger rounded me-4">
                    <span className="fas text-white">
                      <FaFingerprint className="fa-lg" />
                    </span>
                  </div>
                  <div className="icon-content">
                    <h3 className="h5">Enhanced Performance and Time-to-Market</h3>
                    <p>
                    Gain a competitive edge with faster time-to-market, optimized solutions for deployment, and continuous improvement for high-performing systems.
                    </p>
                  </div>
                </li>
                <li className="d-flex align-items-start mb-4">
                  <div className="icon-box bg-dark rounded me-4">
                    <span className="fas text-white">
                      <FaCog className="fa-lg" />
                    </span>
                  </div>
                  <div className="icon-content">
                    <h3 className="h5">Robust Performance Testing and Governance</h3>
                    <p>
                    Ensure optimized solutions with zero performance testing defects, early detection of issues, and a unified team approach to performance testing and engineering.

                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div> */}
          <div className="col-lg-6 col-md-12 order-0 order-lg-1">
            <h4 className="h5 text-primary mt-5">Our Values</h4>
            <h2 style={{ fontSize: "45px" }}>
              The Core Values that Drive Everything
            </h2>
            <br />
            <ul
              className="work-process-list list-unstyled"
              style={{ height: "646px", overflowX: "auto" }}
            >
              <li className="d-flex align-items-start mb-4">
                <div className="process-icon-2 border border-2 rounded-custom bg-white me-4 mt-2">
                  <i className="far fa-2x">
                    <RiNodeTree style={{ color: "red", fontSize: "32px" }} />
                  </i>
                </div>
                <div className="icon-content">
                  <h3 className="h5 mb-2">Innovation at the Core</h3>
                  <p>
                    Foster a culture of innovation where new ideas and
                    technologies, particularly AI, are continuously explored and
                    implemented. Develop cutting-edge AI tools and methodologies
                    that set new standards in software quality assurance.
                  </p>
                </div>
              </li>
              <li className="d-flex align-items-start mb-4">
                <div className="process-icon-2 border border-2 rounded-custom bg-white me-4 mt-2">
                  <i className="far fa-3x">
                    {" "}
                    <FaBezierCurve
                      style={{ color: "blue", fontSize: "32px" }}
                    />
                  </i>
                </div>
                <div className="icon-content">
                  <h3 className="h5 mb-2">
                    AI-Powered Early and Continuous Testing
                  </h3>
                  <p>
                    Use AI-driven testing to identify and resolve early issues,
                    reducing expensive fixes. Implement continuous AI-powered
                    testing for consistent quality and reliability. Predict
                    issues proactively with AI, enabling cost-saving, proactive
                    quality assurance.
                  </p>
                </div>
              </li>
              <li className="d-flex align-items-start mb-4">
                <div className="process-icon-2 border border-2 rounded-custom bg-white me-4 mt-2">
                  <i className="far fa-2x">
                    <GrResources style={{ color: "green", fontSize: "32px" }} />
                  </i>
                </div>
                <div className="icon-content">
                  <h3 className="h5 mb-2">Cost Efficiency and Savings</h3>
                  <p>
                    Provide solutions that optimize resource utilization and
                    reduce the overall cost of quality assurance. Demonstrate
                    how early testing and AI-driven tools can lead to
                    significant cost savings by preventing defects and reducing
                    rework.
                  </p>
                </div>
              </li>
              <li className="d-flex align-items-start mb-4 mb-lg-0">
                <div className="process-icon-2 border border-2 rounded-custom bg-white me-4 mt-2">
                  <i className="far fa-2x">
                    {" "}
                    <FiTruck style={{ color: "purple", fontSize: "32px" }} />
                  </i>
                </div>
                <div className="icon-content">
                  <h3 className="h5 mb-2">Customer-Centric Approach</h3>
                  <p>
                    Partner with clients to understand challenges and provide
                    AI-enhanced, cost-effective solutions. Offer support and
                    guidance throughout development, using AI for real-time
                    insights and recommendations to improve efficiency and
                    reduce costs.
                  </p>
                </div>
              </li>
              <li className="d-flex align-items-start mb-4 mb-lg-0">
                <div className="process-icon-2 border border-2 rounded-custom bg-white me-4 mt-2">
                  <i className="far fa-2x">
                    {" "}
                    <FaRegThumbsUp
                      style={{ color: "#00eaff", fontSize: "32px" }}
                    />
                  </i>
                </div>
                <div className="icon-content">
                  <h3 className="h5 mb-2">Excellence and Reliability</h3>
                  <p>
                    Commit to the highest standards of quality, reliability, and
                    performance in all our AI-enhanced services and products.
                    Ensure that our clients can trust us to deliver consistent
                    and dependable results through the power of AI.
                  </p>
                </div>
              </li>
              <li className="d-flex align-items-start mb-4 mb-lg-0">
                <div className="process-icon-2 border border-2 rounded-custom bg-white me-4 mt-2">
                  <i className="far fa-2x">
                    {" "}
                    <BiBarChartAlt
                      style={{ color: "#ff00ff", fontSize: "32px" }}
                    />
                  </i>
                </div>
                <div className="icon-content">
                  <h3 className="h5 mb-2">Sustainable Growth</h3>
                  <p>
                    Pursue sustainable business practices that contribute to
                    long-term growth and success for our company and our
                    clients. Invest in our team’s professional development,
                    especially in AI technologies, to maintain a high level of
                    expertise and innovation.
                  </p>
                </div>
              </li>
            </ul>
          </div>
          <div className="col-lg-6 col-md-7">
            <div className="feature-img-wrap position-relative d-flex flex-column align-items-end">
              <ul className="img-overlay-list list-unstyled position-absolute">
                <li className="d-flex align-items-center bg-white rounded shadow-sm p-3">
                  <FaCheckCircle className="fas fa-2x me-2 text-primary mb-1" />
                  <h6 className="mb-0">Foster Innovation Culture</h6>
                </li>
                <li className="d-flex align-items-center bg-white rounded shadow-sm p-3">
                  <FaCheckCircle className="fas fa-2x me-2 text-primary mb-1" />
                  <h6 className="mb-0">AI-driven Testing</h6>
                </li>
                <li className="d-flex align-items-center bg-white rounded shadow-sm p-3">
                  <FaCheckCircle className="fas fa-2x me-2 text-primary mb-1" />
                  <h6 className="mb-0">Client-Centric Solutions</h6>
                </li>
              </ul>
              <img
                width={493}
                height={662}
                src="/about/core-team.jpg"
                alt="feature image"
                className="img-fluid rounded-custom"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureImgContentTwo;
