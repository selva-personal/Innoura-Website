/* eslint-disable @next/next/no-img-element */
import React from "react";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

import SectionTitle from "../common/SectionTitle";
import { service_list } from "@utils/data";
import { FaCheckCircle } from "react-icons/fa";

const TabOne = ({ setService }) => {
  return (
    <section className="feature-tab-section ptb-120 bg-light">
      <div className="container">
        <div className="row justify-content-center align-content-center">
          <div className="col-md-10 col-lg-6">
            <div className={`${"text-center"}`}>
              <h2>
                <span className="text-orange">Services</span> We Offer
              </h2>
            </div>
            <SectionTitle
              description="Empowering success through tailored solutions. Discover our comprehensive suite of services today."
              centerAlign
            />
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <ul
              className="nav justify-content-center feature-tab-list-2 mb-0"
              id="nav-tab"
              role="tablist"
            >
              <li className="nav-item">
                <Link href="#!">
                  <a
                    className="nav-link active"
                    to="#tab-1"
                    data-bs-toggle="tab"
                    data-bs-target="#tab-1"
                    role="tab"
                    aria-selected="false"
                    onClick={() => {
                      setService("Performance Engineering");
                    }}
                  >
                    Performance Engineering
                  </a>
                </Link>
              </li>
              <li className="nav-item">
                <Link href="#!">
                  <a
                    className="nav-link"
                    to="#tab-2"
                    data-bs-toggle="tab"
                    data-bs-target="#tab-2"
                    role="tab"
                    aria-selected="false"
                    onClick={() => {
                      setService("Performance testing");
                    }}
                  >
                    Performance testing
                  </a>
                </Link>
              </li>
              <li className="nav-item">
                <Link href="#!">
                  <a
                    className="nav-link"
                    to="#tab-3"
                    data-bs-toggle="tab"
                    data-bs-target="#tab-3"
                    role="tab"
                    aria-selected="false"
                    onClick={() => {
                      setService("Chaos Engineering");
                    }}
                  >
                    Chaos Engineering
                  </a>
                </Link>
              </li>
              <li className="nav-item">
                <Link href="#!">
                  <a
                    className="nav-link"
                    to="#tab-4"
                    data-bs-toggle="tab"
                    data-bs-target="#tab-4"
                    role="tab"
                    aria-selected="false"
                    onClick={() => {
                      setService("Cyber Security");
                    }}
                  >
                    Cyber Security
                  </a>
                </Link>
              </li>
            </ul>
            <div className="tab-content" id="nav-tabContent">
              <div
                className="tab-pane fade pt-60 active show"
                id="tab-1"
                role="tabpanel"
              >
                <div className="row justify-content-center align-items-center justify-content-around">
                  <div className="col-lg-5">
                    <div className="feature-tab-info">
                      <h3>Performance Engineering</h3>
                      <p>
                        Performance engineering involves methodically designing,
                        developing, and fine-tuning systems to meet specific
                        performance benchmarks.
                      </p>
                      <p>
                        This comprehensive process includes thorough analysis,
                        strategic optimizations, and rigorous testing to enhance
                        overall efficiency, reliability, and scalability of the
                        systems being developed.
                      </p>
                    </div>
                    <div className="col-lg-12 col-md-12 order-0 order-lg-1">
                      <div className="why-choose-content">
                        <ul className="list-unstyled d-flex flex-wrap list-two-col">
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Thought leadership
                          </li>
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Personal branding
                          </li>
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Modernized prospecting
                          </li>
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Better win rates
                          </li>
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Showcasing success
                          </li>
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Sales compliance
                          </li>
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Manage smartly
                          </li>
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Communicate fast
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-5">
                    <img
                      src="/screen/widget-12.png"
                      alt="feature tab"
                      className="img-fluid mt-4 mt-lg-0 mt-xl-0"
                    />
                  </div>
                </div>
              </div>
              <div className="tab-pane fade pt-60" id="tab-2" role="tabpanel">
                <div className="row justify-content-center align-items-center justify-content-around">
                  <div className="col-lg-5">
                    <img
                      src="/screen/widget-8.png"
                      alt="feature tab"
                      className="img-fluid mb-4 mb-lg-0 mb-xl-0"
                    />
                  </div>
                  <div className="col-lg-5">
                    <div className="feature-tab-info">
                      <h3>Performance testing</h3>
                      <p>
                        Performance testing is a comprehensive evaluation
                        process that scrutinizes the responsiveness,
                        scalability, and reliability of a system across diverse
                        scenarios, including heavy user loads and fluctuating
                        network conditions.
                      </p>
                      <p>
                        Its primary goal is to uncover potential bottlenecks and
                        guarantee the system's optimal performance and
                        reliability under various circumstances.
                      </p>
                    </div>
                    <div className="col-lg-12 col-md-12 order-0 order-lg-1">
                      <div className="why-choose-content">
                        <ul className="list-unstyled d-flex flex-wrap list-two-col">
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Thought leadership
                          </li>
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Personal branding
                          </li>
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Modernized prospecting
                          </li>
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Better win rates
                          </li>
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Showcasing success
                          </li>
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Sales compliance
                          </li>
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Manage smartly
                          </li>
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Communicate fast
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="tab-pane fade pt-60" id="tab-3" role="tabpanel">
                <div className="row justify-content-center align-items-center justify-content-around">
                  <div className="col-lg-5">
                    <div className="feature-tab-info">
                      <h3>Chaos Engineering</h3>
                      <p>
                        Intrinsicly incentivize corporate synergy with accurate
                        meta-services. Rapidiously parallel task
                        bricks-and-clicks. Leadership skills with revolutionary
                        convergence conveniently develop.
                      </p>
                      <p>
                        Continually expedite business systems without premier
                        testing procedures architect principle-centered
                        e-tailers for progressive maintain open-source
                        solutions.
                      </p>
                    </div>
                    <div className="col-lg-12 col-md-12 order-0 order-lg-1">
                      <div className="why-choose-content">
                        <ul className="list-unstyled d-flex flex-wrap list-two-col">
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Thought leadership
                          </li>
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Personal branding
                          </li>
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Modernized prospecting
                          </li>
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Better win rates
                          </li>
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Showcasing success
                          </li>
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Sales compliance
                          </li>
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Manage smartly
                          </li>
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Communicate fast
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-5">
                    <img
                      src="/screen/widget-11.png"
                      alt="feature tab"
                      className="img-fluid mt-4 mt-lg-0 mt-xl-0"
                    />
                  </div>
                </div>
              </div>

              <div className="tab-pane fade pt-60" id="tab-4" role="tabpanel">
                <div className="row justify-content-center align-items-center justify-content-around">
                  <div className="col-lg-5">
                    <img
                      src="/screen/widget-8.png"
                      alt="feature tab"
                      className="img-fluid mb-4 mb-lg-0 mb-xl-0"
                    />
                  </div>
                  <div className="col-lg-5">
                    <div className="feature-tab-info">
                      <h3>Cyber Security</h3>
                      <p>
                        Performance testing is a comprehensive evaluation
                        process that scrutinizes the responsiveness,
                        scalability, and reliability of a system across diverse
                        scenarios, including heavy user loads and fluctuating
                        network conditions.
                      </p>
                      <p>
                        Its primary goal is to uncover potential bottlenecks and
                        guarantee the system's optimal performance and
                        reliability under various circumstances.
                      </p>
                    </div>
                    <div className="col-lg-12 col-md-12 order-0 order-lg-1">
                      <div className="why-choose-content">
                        <ul className="list-unstyled d-flex flex-wrap list-two-col">
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Thought leadership
                          </li>
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Personal branding
                          </li>
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Modernized prospecting
                          </li>
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Better win rates
                          </li>
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Showcasing success
                          </li>
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Sales compliance
                          </li>
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Manage smartly
                          </li>
                          <li className="py-1">
                            <FaCheckCircle className="far me-2 text-primary" />
                            Communicate fast
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TabOne;
