import React from "react";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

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
               
                <span className="text-orange"> Services</span>
                {" "}We offer
              </h2>
            </div>
          </div>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-6 col-xl-3">
            <div className="digi-service-single mb-4 mb-xl-0">
              <img src="/icons/d-1.svg" alt="icon" />
              <h3 className="h5">Performance Testing</h3>
              <p>
              Cloud scaling boosts app scalability. Testing optimizes performance, removes bottlenecks.
              </p>
              <Link href="/services">
                <a className="read-more-link text-decoration-none">
                  {" "}
                  Explore More{" "}
                  <i>
                    <FiArrowRight />
                  </i>
                </a>
              </Link>
            </div>
          </div>
          <div className="col-lg-6 col-md-6 col-xl-3">
            <div className="digi-service-single mb-4 mb-xl-0">
              <img src="/icons/d-2.svg" alt="icon" />
              <h3 className="h5">Continuous Profiling</h3>
              <p>
              Early issue spotting hastens market entry. Real-time monitoring, low-overhead sampling aid profiling.
              </p>
              <Link href="/services">
                <a className="read-more-link text-decoration-none">
                  {" "}
                  Explore More{" "}
                  <i>
                    <FiArrowRight />
                  </i>
                </a>
              </Link>
            </div>
          </div>
          <div className="col-lg-6 col-md-6 col-xl-3">
            <div className="digi-service-single mb-4 mb-xl-0">
              <img src="/icons/d-3.svg" alt="icon" />
              <h3 className="h5">GC Log Analyzer</h3>
              <p>
              Innoura GC Log Analyzer visualizes trends, memory, pauses, offers optimization advice.
              </p>
              <Link href="/services">
                <a className="read-more-link text-decoration-none">
                  {" "}
                  Explore More{" "}
                  <i>
                    <FiArrowRight />
                  </i>
                </a>
              </Link>
            </div>
          </div>
          <div className="col-lg-6 col-md-6 col-xl-3">
            <div className="digi-service-single mb-4 mb-xl-0">
              <img src="/icons/d-4.svg" alt="icon" />
              <h3 className="h5">Deep Profiling Solution</h3>
              <p>
              Memory profiling finds leaks, excessive usage. Thread profiling detects deadlocks, race conditions.
              </p>
              <Link href="/services">
                <a className="read-more-link text-decoration-none">
                  {" "}
                  Explore More{" "}
                  <i>
                    <FiArrowRight />
                  </i>
                </a>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
