import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FaArrowRight,
  FaDesktop,
  FaTabletAlt,
  FaVectorSquare,
  FaCheck,
} from "react-icons/fa";

const SlptLoadTest = () => {
  return (
    <section className="ptb-120 bg-dark">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-6">
            <div className="text-center">
              <h2 style={{ marginTop: "40px" }}>
              Why SLPT  <span className="text-pink">Load Test </span>?
              </h2>
              <p>
              Effortlessly upload, configure, and scale performance tests in minutes with SLPT&apos;s intuitive UI and powerful features
              </p>
            </div>
          </div>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-12">
            <div className="service-tabs">
              <ul
                className="nav nav-pills d-flex justify-content-center"
                id="pills-tab"
                role="tablist"
              >
                <li className="nav-item" role="presentation">
                  <button
                    className="nav-link active me-4"
                    id="pills-home-tab"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-home"
                    type="button"
                    role="tab"
                    aria-controls="pills-home"
                    aria-selected="true"
                  >
                    <i className="me-3">
                      <FaDesktop />
                    </i>
                    <span>Seamless Testing Execution</span>
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className="nav-link me-4"
                    id="pills-profile-tab"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-profile"
                    type="button"
                    role="tab"
                    aria-controls="pills-profile"
                    aria-selected="false"
                  >
                    <i className=" me-3">
                      <FaTabletAlt />
                    </i>
                    <span>Rapid Load Testing</span>
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className="nav-link"
                    id="pills-contact-tab"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-contact"
                    type="button"
                    role="tab"
                    aria-controls="pills-contact"
                    aria-selected="false"
                  >
                    <i className="me-2">
                      <FaVectorSquare />
                    </i>
                    <span>
Enhanced Mobile Integration</span>
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className="nav-link  me-4"
                    id="pills-four-tab"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-four"
                    type="button"
                    role="tab"
                    aria-controls="pills-four"
                    aria-selected="false"
                  >
                    <i className="me-3 " style={{ marginLeft: "1rem" }}>
                      <FaDesktop />
                    </i>
                    <span>Automated Scripting</span>
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className="nav-link  me-4"
                    id="pills-five-tab"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-five"
                    type="button"
                    role="tab"
                    aria-controls="pills-five"
                    aria-selected="false"
                  >
                    <i className="me-3">
                      <FaDesktop />
                    </i>
                    <span>Dynamic Detection</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="tab-content" id="pills-tabContent">
            <div
              className="tab-pane fade show active"
              id="pills-home"
              role="tabpanel"
              aria-labelledby="pills-home-tab"
            >
              <div className="tab-content-wrapper pt-60">
                <div className="row align-items-center">
                  <div className="col-md-6">
                    <div className="text-center mb-5 mb-lg-0">
                      <Image
                        src="/slpt/tab_img1.png"
                        alt="Person"
                        className="img-fluid"
                        width={497}
                        height={570}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="tab-right-content">
                      <h2>
                        Quickly set up large-scale <br />
                        performance tests
                      </h2>
                      <p>
                        Utilize our user-friendly interface to upload and set up
                        scripts, integrating popular open-source tools such as
                        Apache JMeter™, Selenium, Gatling, Grinder, Locust, and
                        more. Enjoy real-time control over parameters like
                        threads, hits/sec, and arrival rates. Leverage our
                        multi-test feature for faster, parallel test cycles and
                        analysis.
                      </p>
                      <ul className="list-unstyled">
                        <li>
                          <i className="text-primary">
                            <FaCheck />
                          </i>
                          <span>User-friendly script setup</span>
                        </li>
                        <li>
                          <i className="text-primary">
                            <FaCheck />
                          </i>
                          <span>Real-time control</span>
                        </li>
                        <li>
                          <i className="text-primary">
                            <FaCheck />
                          </i>
                          <span>Multi-test parallelization</span>
                        </li>
                      </ul>
                      <Link href="/about-us" >
                        <div className="text-white link-with-icon text-decoration-none mt-4">
                          Know More About Us
                          <i>
                            <FaArrowRight />
                          </i>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="tab-pane fade"
              id="pills-profile"
              role="tabpanel"
              aria-labelledby="pills-profile-tab"
            >
              <div className="tab-content-wrapper pt-60">
                <div className="row align-items-center">
                  <div className="col-md-6">
                    <div className="pe-5 mb-5 mb-lg-0">
                      <Image
                        src="/slpt/tab_img2.png"
                        alt="Person"
                        className="img-fluid"
                        width={588}
                        height={591}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="tab-right-content">
                      <h2>
                        Accelerate testing with parallel <br />
                        test execution
                      </h2>
                      <p>
                        SLPT enables simulation of over two million virtual
                        users worldwide, spanning 56 locations (Asia Pacific,
                        Europe, North and South America). Select AWS, Google, or
                        Azure as your cloud provider. Need testing within your
                        network or cloud? No issue. Employ SLPT&apos;s
                        Dockerized private agents to generate load behind your
                        firewall. Installation is swift, facilitating continuous
                        testing from development to production.
                      </p>
                      <ul className="list-unstyled">
                        <li>
                          <i className="text-primary">
                            <FaCheck />
                          </i>
                          <span>Global user simulation</span>
                        </li>
                        <li>
                          <i className="text-primary">
                            <FaCheck />
                          </i>
                          <span>Cloud provider flexibility</span>
                        </li>
                        <li>
                          <i className="text-primary">
                            <FaCheck />
                          </i>
                          <span>Firewall load generation</span>
                        </li>
                      </ul>
                      <Link href="/about-us" >
                        <div className="text-white link-with-icon text-decoration-none mt-4">
                          Know More About Us
                          <i>
                            <FaArrowRight />
                          </i>
                        </div>
                      </Link>
                    </div>
                    {/* <div className="tab-right-content">
                      <h2>Automation Power</h2>
                      <p>
                        Continually network effective bandwidth whereas
                        goal-oriented schemas. Intrinsicly incentivize corporate
                        synergy with accurate task bricks-and-clicks leadership
                        skills.
                      </p>
                      <ul className="list-unstyled">
                        <li>
                          <i className="text-primary">
                            <FaCheck />
                          </i>
                          <span>Digital Conferance</span>
                        </li>
                        <li>
                          <i className="text-primary">
                            <FaCheck />
                          </i>
                          <span>Great Speak</span>
                        </li>
                        <li>
                          <i className="text-primary">
                            <FaCheck />
                          </i>
                          <span>Event Mangement</span>
                        </li>
                      </ul>
                      <Link href="/about-us" >
                        <div className="text-white link-with-icon text-decoration-none mt-4">
                          Know More About Us
                          <i>
                            <FaArrowRight />
                          </i>
                        </div>
                      </Link>
                    </div> */}
                  </div>
                </div>
              </div>
            </div>
            <div
              className="tab-pane fade"
              id="pills-contact"
              role="tabpanel"
              aria-labelledby="pills-contact-tab"
            >
              <div className="tab-content-wrapper pt-60">
                <div className="row align-items-center">
                  <div className="col-md-6">
                    <div className="mb-5 mb-lg-0">
                      <Image
                        src="/slpt/tab_img3.png"
                        alt="Person"
                        width={555}
                        height={616}
                        className="img-fluid"
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="tab-right-content">
                      <h2>
                        Improved Mobile Testing
                        <br />
                        with SLPT
                      </h2>
                      <p>
                        SLPT&apos;s performance testing seamlessly integrates
                        with mobile testing for comprehensive user experience
                        evaluation. Coupled with Perfecto, it enables testing of
                        both mobile UX and backend under cloud load, scaling up
                        to two million virtual users. The solution replicates
                        authentic mobile traffic patterns. Experience both
                        products in action with a personalized demo.
                      </p>
                      <ul className="list-unstyled">
                        <li>
                          <i className="text-primary">
                            <FaCheck />
                          </i>
                          <span>Mobile integration excellence</span>
                        </li>
                        <li>
                          <i className="text-primary">
                            <FaCheck />
                          </i>
                          <span>Scalable cloud testing</span>
                        </li>
                        <li>
                          <i className="text-primary">
                            <FaCheck />
                          </i>
                          <span>Authentic traffic simulation</span>
                        </li>
                      </ul>
                      <Link href="/about-us" >
                        <div className="text-white link-with-icon text-decoration-none mt-4">
                          Know More About Us
                          <i>
                            <FaArrowRight />
                          </i>
                        </div>
                      </Link>
                    </div>
                    {/* <div className="tab-right-content">
                      <h2>Advanced Technology</h2>
                      <p>
                        Continually network effective bandwidth whereas
                        goal-oriented schemas. Intrinsicly incentivize corporate
                        synergy with accurate task bricks-and-clicks leadership
                        skills.
                      </p>
                      <ul className="list-unstyled">
                        <li>
                          <i className="text-primary">
                            <FaCheck />
                          </i>
                          <span>Digital Conferance</span>
                        </li>
                        <li>
                          <i className="text-primary">
                            <FaCheck />
                          </i>
                          <span>Great Speak</span>
                        </li>
                        <li>
                          <i className="text-primary">
                            <FaCheck />
                          </i>
                          <span>Event Mangement</span>
                        </li>
                      </ul>
                      <Link href="/about-us" >
                        <div className="text-white link-with-icon text-decoration-none mt-4">
                          Know More About Us
                          <i>
                            <FaArrowRight />
                          </i>
                        </div>
                      </Link>
                    </div> */}
                  </div>
                </div>
              </div>
            </div>
            <div
              className="tab-pane fade "
              id="pills-four"
              role="tabpanel"
              aria-labelledby="pills-four-tab"
            >
              <div className="tab-content-wrapper pt-60">
                <div className="row align-items-center">
                  <div className="col-md-6">
                    <div className="text-center mb-5 mb-lg-0">
                      <Image
                        src="/slpt/tab_img2.png"
                        alt="Person"
                        className="img-fluid"
                        width={497}
                        height={570}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="tab-right-content">
                      <h2>
                        Scriptless Performance Testing
                        <br />
                        with SLPT
                      </h2>
                      <p>
                        Easily construct testing scenarios interactively,
                        ranging from basic single-endpoint tests to intricate
                        multi-step workflows. Choose between various HTTP
                        methods like Get, Post, Put, and more. Apply assertions
                        on different parameters such as Text, Response time,
                        JSONPath, and Regex. Extract and store response data for
                        subsequent requests. Set default addresses, global
                        variables, and headers for multiple calls. Save and
                        commit created scripts using SLPT after each test run.
                      </p>
                      <ul className="list-unstyled">
                        <li>
                          <i className="text-primary">
                            <FaCheck />
                          </i>
                          <span>Interactive scenario building</span>
                        </li>
                        <li>
                          <i className="text-primary">
                            <FaCheck />
                          </i>
                          <span>Versatile HTTP methods</span>
                        </li>
                        <li>
                          <i className="text-primary">
                            <FaCheck />
                          </i>
                          <span>Efficient script management</span>
                        </li>
                      </ul>
                      <Link href="/about-us" >
                        <div className="text-white link-with-icon text-decoration-none mt-4">
                          Know More About Us
                          <i>
                            <FaArrowRight />
                          </i>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="tab-pane fade "
              id="pills-five"
              role="tabpanel"
              aria-labelledby="pills-five-tab"
            >
              <div className="tab-content-wrapper pt-60">
                <div className="row align-items-center">
                  <div className="col-md-6">
                    <div className="text-center mb-5 mb-lg-0">
                      <Image
                        src="/slpt/tab_img3.png"
                        alt="Person"
                        className="img-fluid"
                        width={497}
                        height={570}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="tab-right-content">
                      <h2>
                        Guarantee Accurate API Testing <br />
                        with SLPT&apos;s Auto Correlation Plugin
                      </h2>
                      <p>
                        SLPT&apos;s Auto Correlation feature ensures precise API
                        testing in dynamic environments. This plugin employs
                        advanced algorithms to detect dynamic parameters,
                        eliminating manual updates and saving significant time.
                        Proposed changes are automatically applied, streamlining
                        script preparation for execution. Additionally, users
                        can save correlation rules as templates, enhancing
                        testing efficiency and facilitating collaboration within
                        teams through BlazeMeter&apos;s repository integration.
                      </p>
                      <ul className="list-unstyled">
                        <li>
                          <i className="text-primary">
                            <FaCheck />
                          </i>
                          <span>Dynamic parameter detection</span>
                        </li>
                        <li>
                          <i className="text-primary">
                            <FaCheck />
                          </i>
                          <span>Automatic updates</span>
                        </li>
                        <li>
                          <i className="text-primary">
                            <FaCheck />
                          </i>
                          <span>Template collaboration efficiency</span>
                        </li>
                      </ul>
                      <Link href="/about-us" >
                        <div className="text-white link-with-icon text-decoration-none mt-4">
                          Know More About Us
                          <i>
                            <FaArrowRight />
                          </i>
                        </div>
                      </Link>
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

export default SlptLoadTest;
