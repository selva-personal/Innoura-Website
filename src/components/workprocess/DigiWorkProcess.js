import React from "react";
import Link from "next/link";

export default function DigiWorkProcess() {
  return (
    <section className="digi-how-works ptb-120">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="digi-how-works-left">
              <div>
                <span className="span-arrow">How It Works</span>
                <img src="/arro-right.svg" className="img-fluid" alt="arrow" />
              </div>
              <h2>
                Our Solution for Cost-Effective Performance Defect Prevention
                {/* <span className="text-orange">Social Media</span> */}
              </h2>
              <p>
                Our bullet proof process: Preventing performance defects is
                cheaper than fixing them. However, identifying and reproducing
                bottlenecks in advance can be challenging, leading to costly
                repercussions in terms of time and resources.
              </p>
              <Link href="/request-for-demo">
                <a className="btn rounded-pill bg-orange mt-3">
                  {" "}
                  Request a Quoate
                </a>
              </Link>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="digi-how-works-right mt-5 mt-lg-0">
              <div className="dig-how-steps">
                <ul className="list-unstyled mb-0">
                  <li className="d-md-flex justify-content-between align-items-center mb-3">
                    <div className="me-3">
                      <img
                        src="/icons/st-1.png"
                        className="img-fluid mb-3 mb-md-0"
                        alt="icons"
                      />
                    </div>
                    <div>
                      {/* <span className="text-orange fw-bold">Step 1</span> */}
                      <h6>Costly Performance Defects</h6>
                      <p className="m-0">
                        Most performance defects end up costing more than it
                        would have cost to prevent them.
                      </p>
                    </div>
                  </li>
                  <li className="d-md-flex justify-content-between align-items-center mb-3">
                    <div className="me-3">
                      <img
                        src="/icons/st-2.png"
                        className="img-fluid mb-3 mb-md-0"
                        alt="icons"
                      />
                    </div>
                    <div>
                      {/* <span className="text-orange fw-bold">Step 2</span> */}
                      <h6>Anticipating Bottlenecks Proactively</h6>
                      <p className="m-0">
                        Identifying and reproducing these bottleneck beforehand
                        becomes a huge task.
                      </p>
                    </div>
                  </li>
                  <li className="d-md-flex justify-content-between align-items-center">
                    <div className="me-3">
                      <img
                        src="/icons/st-3.png"
                        className="img-fluid mb-3 mb-md-0"
                        alt="icons"
                      />
                    </div>
                    <div>
                      {/* <span className="text-orange fw-bold">Step 3</span> */}
                      <h6>Impact of Defects</h6>
                      <p className="m-0">
                        Defects are expensive when they occur, both the direct
                        costs of fixing the defects and the indirect costs
                        because of lost business, and lost development time.
                      </p>
                    </div>
                  </li>
                </ul>
                <div className="shape">
                  <ul className="list-unstyled mb-0">
                    <li></li>
                    <li></li>
                    <li></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
