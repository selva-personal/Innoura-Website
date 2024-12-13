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
              <h2 className="" style={{ fontSize: "45px" }}>
                <span className="" style={{ color: "#fd035a" }}>
                  Services
                </span>{" "}
                We offer
              </h2>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="digi-service-single">
              <img
                src="/services/managed-stage.png"
                alt="manage-stage"
                style={{ width: "20%" }}
              />
              <h3 className="h5 mt-2">Managed Stage</h3>
              <p>
                Accelerate development with on-demand dynamic staging
                environments that enhance collaboration, deployment speed, and
                revenue growth.
              </p>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="digi-service-single">
              <img
                src="/service/performance-engineering.png"
                alt="performance-engineering"
                style={{ width: "20%" }}
              />
              <h3 className="h5 mt-2">Performance Engineering</h3>
              <p>
                Performance engineering focuses on systematically designing,
                developing, and optimizing systems to achieve specific
                performance benchmarks effectively.
              </p>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="digi-service-single">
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
            </div>
          </div>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="digi-service-single">
              <img
                src="/service/chaos-engineering.png"
                alt="chaos-engineering"
              />
              <h3 className="h5">Chaos Engineering</h3>
              <p>
                Chaos Engineering deliberately induces system failures to reveal
                weaknesses and enhance resilience through intentional testing.
              </p>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="digi-service-single">
              <img src="/service/cyber-security.png" alt="cyber-security" />
              <h3 className="h5">Cyber Security</h3>
              <p>
                Cyber Security is to protect digital systems, networks, and data
                from unauthorized access, cyber attacks, and other malicious
                activities.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Link href={{ pathname: "/services" }}>
            <div className="btn rounded-pill bg-orange me-3 mt-4">
              Know More
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
