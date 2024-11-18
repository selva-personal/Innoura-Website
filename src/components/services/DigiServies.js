import React from "react";
import Link from "next/link";
// import { TbSettingsShare } from "react-icons/tb";

export default function DigiSerives() {
  return (
    <section className="digi-services pb-60">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <div className="text-center mb-5">
              <div>
                {/* <span className="span-arrow">Best Digital Agency</span> */}
                {/* <img src="/arro-right.svg" alt="arrow" /> */}
              </div>
              <h2>
                <span className="" style={{ color: "#fd035a" }}>
                  {" "}
                  Services
                </span>{" "}
                 We offer
              </h2>
            </div>
          </div>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-6 col-xl-3">
            <div className="digi-service-single mb-4 mb-xl-0">
              <img
                src="/service/performance-engineering.png"
                alt="performance-engineering"
                style={{ width: "20%" }}
              />
              <h3 className="h5 mt-2">Performance Engineering</h3>
              <p>
                Performance Engineering involves methodically designing,
                developing, and fine-tuning systems to meet specific performance
                benchmarks.
              </p>
              {/* <Link  href={{ pathname: '/services', query: { service: 'PerformanceEngineering' } }} >
                <div className="read-more-link text-decoration-none">
                  {" "}
                  Explore More{" "}
                  <i>
                    <FiArrowRight />
                  </i>
                </div>
              </Link> */}
            </div>
          </div>
          <div className="col-lg-6 col-md-6 col-xl-3">
            <div className="digi-service-single mb-4 mb-xl-0">
              <img
                src="/service/performance-testing.png"
                alt="performance-testing"
                style={{ width: "20%" }}
              />
              <h3 className="h5 mt-2">Performance Testing</h3>

              <p>
                Performance Testing evaluates system responsiveness,
                scalability, reliability under varied conditions, including
                heavy loads, network changes.
              </p>
              {/* <Link href={{ pathname: '/services', query: { service: 'PerformanceTesting' } }} >
                <div className="read-more-link text-decoration-none">
                  {" "}
                  Explore More{" "}
                  <i>
                    <FiArrowRight />
                  </i>
                </div>
              </Link> */}
            </div>
          </div>
          <div className="col-lg-6 col-md-6 col-xl-3">
            <div className="digi-service-single mb-4 mb-xl-0">
              <img
                src="/service/chaos-engineering.png"
                alt="chaos-engineering"
              />
              <h3 className="h5">Chaos Engineering</h3>
              <p>
                Chaos Engineering deliberately induces system failures to reveal
                weaknesses and enhance resilience through intentional testing.
              </p>
              {/* <Link href={{ pathname: '/services', query: { service: 'ChaosEngineering' } }} >
                <div className="read-more-link text-decoration-none">
                  {" "}
                  Explore More{" "}
                  <i>
                    <FiArrowRight />
                  </i>
                </div>
              </Link> */}
            </div>
          </div>
          <div className="col-lg-6 col-md-6 col-xl-3">
            <div className="digi-service-single mb-4 mb-xl-0">
              <img src="/service/cyber-security.png" alt="cyber-security" />
              <h3 className="h5">Cyber Security</h3>
              <p>
                Cyber Security is to protect digital systems, networks, and data
                from unauthorized access, cyber attacks, and other malicious
                activities.
              </p>
              {/* <Link href={{ pathname: '/services', query: { service: 'CyberSecurity' } }}  >
                <div className="read-more-link text-decoration-none">
                  {" "}
                  Explore More{" "}
                  <i>
                    <FiArrowRight />
                  </i>
                </div>
              </Link> */}
            </div>
          </div>
        </div>
        <div className="" style={{ textAlign: "center" }}>
          <Link href={{ pathname: "/services" }} className="">
            <div className="btn rounded-pill bg-orange me-3 mt-4">
              Know More
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
