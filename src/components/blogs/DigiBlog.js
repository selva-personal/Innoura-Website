import SectionTitle from "@components/common/SectionTitle";
import Link from "next/link";
import React from "react";
import { FiArrowRight } from "react-icons/fi";
import styles from "./style.module.css";

export default function DigiBlog() {
  return (
    <section className="dg-news pt-60 pb-60">
      <div className="container">
        <div className="row justify-content-between align-items-end mb-5">
          {/* <div className="col-lg-6 col-md-6">
            <div>
              <div>
                <span className="span-arrow">News & Blogs</span>
                <img src="/arro-right.svg" alt="arrow" />
              </div>
              <h2>Browse our Articles on Marketing & Growth</h2>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="text-md-end mt-3 mt-md-0">
              <Link href="/blogs">
                <a className="btn rounded-pill btn-outline-dark">
                  Browse Articles
                </a>
              </Link>
            </div>
          </div> */}
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-12 col-md-12">
            <SectionTitle
              subtitle=""
              title={
                <span>
                  Check Our Latest{" "}
                  <span style={{ color: "#fd035a" }}>Blogs</span>
                </span>
              }
            />
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="digi-blog-single border p-3 rounded mb-4 mb-lg-4">
              <div>
                <div>
                  <div className="digi-blog-thumb">
                    <img
                      src="/blog/unveiling-the-power-of-performance-testing-ensuring-software-excellence-through-stress-testing.jpg"
                      className="img-fluid w-100 rounded-top"
                      alt="Person"
                      style={{ height: "215px" }}
                    />
                    {/* <span className="d-tag marketing">Marketing</span> */}
                  </div>
                  <div className="mt-4 digi-blog-info">
                    <span className="fs-sm text-muted fw-normal">
                      <i className="fal fa-calendar-minus me-2"></i>22 Feb, 2024
                    </span>
                    <Link href="/unveiling-the-power-of-performance-testing-ensuring-software-excellence-through-stress-testing">
                      <h4 className={`${styles.hoverLink}`}>
                        Unveiling the Power of Performance Testing: Ensuring
                        Software Excellence Through Stress Testing
                      </h4>
                    </Link>
                    <p>
                      In software development, high-performance apps are
                      crucial. Stress testing uncovers weaknesses, enhancing
                      overall performance.
                    </p>
                    {/* move arrow */}
                    <Link href="/unveiling-the-power-of-performance-testing-ensuring-software-excellence-through-stress-testing">
                      <div className="read-more-link text-decoration-none">
                        Explore More{" "}
                        <i>
                          <FiArrowRight />
                        </i>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="digi-blog-single border p-3 rounded mb-4 mb-lg-0">
              <div>
                <div>
                  <div className="digi-blog-thumb">
                    <img
                      src="/blog/comprehending-gc-log-analyzer-an-in-depth-exploration-of-garbag-collection-log-analysis-tools.jpg"
                      className="img-fluid w-100 rounded-top"
                      alt="Person"
                      style={{ height: "214px" }}
                    />
                    {/* <span className="d-tag design">Marketing</span> */}
                  </div>
                  <div className="mt-4 digi-blog-info">
                    <span className="fs-sm text-muted fw-normal">
                      <i className="fal fa-calendar-minus me-2"></i>24 Apr, 2024
                    </span>
                    <Link href="/comprehending-gc-log-analyzer-an-in-depth-exploration-of-garbag-collection-log-analysis-tools">
                      <h4 className={`${styles.hoverLink}`}>
                        Comprehending GC Log Analyzer: An In-depth Exploration
                        of Garbage Collection Log Analysis Tools
                      </h4>
                    </Link>
                    <p>
                      Garbage collection (GC) is essential in managing memory
                      for Java applications. Analyzing logs helps optimize
                      performance.
                    </p>
                    <Link href="/comprehending-gc-log-analyzer-an-in-depth-exploration-of-garbag-collection-log-analysis-tools">
                      <div className="read-more-link text-decoration-none">
                        {" "}
                        Explore More{" "}
                        <i>
                          <FiArrowRight />
                        </i>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="digi-blog-single border p-3 rounded mb-4 mb-lg-0">
              <div>
                <div>
                  <div className="digi-blog-thumb">
                    <img
                      src="/blog/software-performance-excellence-the-power-of-continuous-profiling-and-runtime-analysis-with-datalog.jpg"
                      className="img-fluid w-100 rounded-top"
                      alt="Person"
                      style={{ height: "214px" }}
                    />
                    {/* <span className="d-tag design">Marketing</span> */}
                  </div>
                  <div className="mt-4 digi-blog-info">
                    <span className="fs-sm text-muted fw-normal">
                      <i className="fal fa-calendar-minus me-2"></i>28 Apr, 2024
                    </span>
                    <Link href="/software-performance-excellence-the-power-of-continuous-profiling-and-runtime-analysis-with-datalog">
                      <h4 className={`${styles.hoverLink}`}>
                        Software Performance Excellence: The Power of Continuous
                        Profiling and Runtime Analysis with Datadog
                      </h4>
                    </Link>
                    <p>
                      In software development, ensuring top performance is
                      essential. Continuous profiling provides insights.
                    </p>
                    <Link href="/software-performance-excellence-the-power-of-continuous-profiling-and-runtime-analysis-with-datalog">
                      <div className="read-more-link text-decoration-none">
                        {" "}
                        Explore More{" "}
                        <i>
                          <FiArrowRight />
                        </i>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* <div className="col-lg-4 col-md-6">
            <div className="digi-blog-list">
              <div className="list-header">
                <h5>The Top Three Insights</h5>
              </div>
              <div className="digi-blog-posts">
                <ul className="list-unstyled">
                  <li className="mb-3">
                    <Link href="/blog-single">
                      <a>
                        <span className="fs-sm text-muted">
                          John Carter October 30, 2021
                        </span>
                        <h5 className="h6">
                          5 SEO Factors to Consider for your Website to rank
                          Better
                        </h5>
                      </a>
                    </Link>
                  </li>
                  <li className="mb-3">
                    <Link href="/blog-single">
                      <a>
                        <span className="fs-sm text-muted">
                          John Carter October 30, 2021
                        </span>
                        <h5 className="h6">
                          5 SEO Factors to Consider for your Website to rank
                          Better
                        </h5>
                      </a>
                    </Link>
                  </li>
                  <li className="mb-3">
                    <Link href="/blog-single">
                      <a>
                        <span className="fs-sm text-muted">
                          John Carter October 30, 2021
                        </span>
                        <h5 className="h6">
                          5 SEO Factors to Consider for your Website to rank
                          Better
                        </h5>
                      </a>
                    </Link>
                  </li>
                  <li className="mb-3">
                    <Link href="/blog-single">
                      <a>
                        <span className="fs-sm text-muted">
                          John Carter October 30, 2021
                        </span>
                        <h5 className="h6">
                          5 SEO Factors to Consider for your Website to rank
                          Better
                        </h5>
                      </a>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
}
