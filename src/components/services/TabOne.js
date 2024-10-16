/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
// import { FiArrowRight } from "react-icons/fi";

import SectionTitle from "../common/SectionTitle";
// import { service_list } from "@utils/data";
import { FaCheckCircle } from "react-icons/fa";
import styles from "./style.module.css"
import { useRouter } from 'next/router';


const TabOne = ({ setService }) => {
  const router = useRouter();
  const { service } = router.query; 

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
                  <div
                    className="nav-link active "
                    to="#tab-1"
                    data-bs-toggle="tab"
                    data-bs-target="#tab-1"
                    role="tab"
                    aria-selected="false"
                    onClick={() => {
                      setService("PerformanceEngineering");
                    }}
                    style={{
                      backgroundColor:
                        service === "PerformanceEngineering"
                          ? "#175cff"
                          : "hsla(0, 0%, 85%, .25)",
                      color:
                        service === "PerformanceEngineering"
                          ? "white"
                          : "#575757",
                      border:
                        service === "PerformanceEngineering"
                          ? "2px solid hsla(0, 0%, 85%, .2)"
                          : "#175cff",
                          
                    }}
                  >
                    Performance Engineering
                  </div>
                </Link>
              </li>
              <li className="nav-item">
                <Link href="#!">
                  <div
                    className="nav-link"
                    to="#tab-2"
                    data-bs-toggle="tab"
                    data-bs-target="#tab-2"
                    role="tab"
                    aria-selected="false"
                    onClick={() => {
                      setService("PerformanceTesting");
                    }}
                    style={{
                      backgroundColor:
                        service === "PerformanceTesting"
                          ? "#175cff"
                          : "hsla(0, 0%, 85%, .25)",
                      color:
                        service === "PerformanceTesting" ? "white" : "#575757",
                      border:
                        service === "PerformanceTesting"
                          ? "2px solid hsla(0, 0%, 85%, .2)"
                          : "#175cff",
                    }}
                  >
                    Performance Testing
                  </div>
                </Link>
              </li>
              <li className="nav-item">
                <Link href="#!">
                  <div
                    className="nav-link"
                    to="#tab-3"
                    data-bs-toggle="tab"
                    data-bs-target="#tab-3"
                    role="tab"
                    aria-selected="false"
                    onClick={() => {
                      setService("ChaosEngineering");
                    }}
                    style={{
                      backgroundColor:
                        service === "ChaosEngineering"
                          ? "#175cff"
                          : "hsla(0, 0%, 85%, .25)",
                      color:
                        service === "ChaosEngineering" ? "white" : "#575757",
                      border:
                        service === "ChaosEngineering"
                          ? "2px solid hsla(0, 0%, 85%, .2)"
                          : "#175cff",
                    }}
                  >
                    Chaos Engineering
                  </div>
                </Link>
              </li>
              <li className="nav-item">
                <Link href="#!">
                  <div
                    className="nav-link"
                    to="#tab-4"
                    data-bs-toggle="tab"
                    data-bs-target="#tab-4"
                    role="tab"
                    aria-selected="false"
                    onClick={() => {
                      setService("CyberSecurity");
                    }}
                    style={{
                      backgroundColor:
                        service === "CyberSecurity"
                          ? "#175cff"
                          : "hsla(0, 0%, 85%, .25)",
                      color: service === "CyberSecurity" ? "white" : "#575757",
                      border:
                        service === "CyberSecurity"
                          ? "2px solid hsla(0, 0%, 85%, .2)"
                          : "#175cff",
                    }}
                  >
                    Cyber Security
                  </div>
                </Link>
              </li>
            </ul>
            <div className="tab-content" id="nav-tabContent">
              {service === "Performance Engineering" && (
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
                          Performance Engineering involves methodically
                          designing, developing, and fine-tuning systems to meet
                          specific performance benchmarks.
                        </p>
                        <p>
                          This comprehensive process includes thorough analysis,
                          strategic optimizations, and rigorous testing to
                          enhance overall efficiency, reliability, and
                          scalability of the systems being developed.
                        </p>
                      </div>
                      <div className="col-lg-12 col-md-12 order-0 order-lg-1">
                        <div className="why-choose-content">
                          <ul className="list-unstyled d-flex flex-wrap list-two-col">
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Enhances scalability
                            </li>
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Improves reliability
                            </li>
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Optimizes efficiency
                            </li>
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Identifies bottlenecks
                            </li>
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Enhances user experience
                            </li>
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Reduces downtime
                            </li>
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Increases productivity
                            </li>
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Mitigates risks
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-5">
                      <img
                        src="/screen/performanceEngi.png"
                        alt="feature tab"
                        className={`${styles.imgBorderRadius} img-fluid mt-4 mt-lg-0 mt-xl-0`}
                      />
                    </div>
                  </div>
                </div>
              )}

              {service === "Performance Testing" && (
                <div className="tab-pane fade pt-60 active show" >
                  <div className="row justify-content-center align-items-center justify-content-around">
                    <div className="col-lg-5">
                      <img
                        src="/screen/Performance1.png"
                        alt="feature tab"
                        className={`img-fluid mb-4 mb-lg-0 mb-xl-0 ${styles.imgBorderRadius}`}
                      />
                    </div>
                    <div className="col-lg-5">
                      <div className="feature-tab-info">
                        <h3>Performance Testing</h3>
                        <p>
                          Performance Testing is a comprehensive evaluation
                          process that scrutinizes the responsiveness,
                          scalability, and reliability of a system across
                          diverse scenarios, including heavy user loads and
                          fluctuating network conditions.
                        </p>
                        <p>
                          Its primary goal is to uncover potential bottlenecks
                          and guarantee the system&apos;s optimal performance
                          and reliability under various circumstances.
                        </p>
                      </div>
                      <div className="col-lg-12 col-md-12 order-0 order-lg-1">
                        <div className="why-choose-content">
                          <ul className="list-unstyled d-flex flex-wrap list-two-col">
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Identifies bottlenecks
                            </li>
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Improves efficiency
                            </li>
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Enhances scalability
                            </li>
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Validates capacity
                            </li>
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Detects issues early
                            </li>
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Enhances user experience
                            </li>
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Reduces downtime
                            </li>
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Increases reliability
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {service === "Chaos Engineering" && (
                <div className="tab-pane fade pt-60 active show" >
                  <div className="row justify-content-center align-items-center justify-content-around">
                    <div className="col-lg-5">
                      <div className="feature-tab-info">
                        <h3>Chaos Engineering</h3>
                        <p>
                          Chaos Engineering is a practice of intentionally
                          causing system failures to uncover weaknesses and
                          improve resilience.
                        </p>
                        <p>
                          By simulating real-world scenarios, it helps
                          businesses build more robust systems that can
                          withstand unexpected challenges, ensuring reliable
                          performance and enhancing customer satisfaction.
                        </p>
                      </div>
                      <div className="col-lg-12 col-md-12 order-0 order-lg-1">
                        <div className="why-choose-content">
                          <ul className="list-unstyled d-flex flex-wrap list-two-col">
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Reveals weaknesses
                            </li>
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Improves resilience
                            </li>
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Enhances reliability
                            </li>
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Identifies vulnerabilities
                            </li>
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Builds confidence
                            </li>
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Enhances preparedness
                            </li>
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Proactively tests systems
                            </li>
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Optimizes performance
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-5">
                      <img
                        src="/screen/chaosEngineering.png"
                        alt="feature tab"
                        className={`img-fluid mt-4 mt-lg-0 mt-xl-0 ${styles.imgBorderRadius}`}
                      />
                    </div>
                  </div>
                </div>
              )}
              {service === "Cyber Security" && (
                <div className="tab-pane fade pt-60 active show" >
                  <div className="row justify-content-center align-items-center justify-content-around">
                    <div className="col-lg-5">
                      <img
                        src="/screen/cyberSecurity.png"
                        alt="feature tab"
                        className={`img-fluid mb-4 mb-lg-0 mb-xl-0 ${styles.imgBorderRadius}`}
                      />
                    </div>
                    <div className="col-lg-5">
                      <div className="feature-tab-info">
                        <h3>Cyber Security</h3>
                        <p>
                          Cyber Security is to protect digital systems,
                          networks, and data from unauthorized access, cyber
                          attacks, and other malicious activities.
                        </p>
                        <p>
                          It aims to safeguard sensitive information, ensure the
                          confidentiality, integrity, and availability of data,
                          and mitigate risks posed by cyber threats in the
                          digital environment.
                        </p>
                      </div>
                      <div className="col-lg-12 col-md-12 order-0 order-lg-1">
                        <div className="why-choose-content">
                          <ul className="list-unstyled d-flex flex-wrap list-two-col">
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Protects data
                            </li>
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Prevents breaches
                            </li>
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Ensures compliance
                            </li>
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Safeguards privacy
                            </li>
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Mitigates risks
                            </li>
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Maintains trust
                            </li>
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Enhances resilience
                            </li>
                            <li className="py-1">
                              <FaCheckCircle className="far me-2 text-primary" />
                              Prevents disruptions
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TabOne;
