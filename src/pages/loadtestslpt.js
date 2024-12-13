import Link from "next/link";
import React, { useEffect, useState } from "react";
import { FaArrowRight, FaCheck } from "react-icons/fa";

const LoadTestSlpt = () => {
  const [activeId, setActiveId] = useState("load1");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    const items = document.querySelectorAll(".scroll-item");
    items.forEach((item) => {
      observer.observe(item);
    });

    return () => {
      items.forEach((item) => {
        observer.unobserve(item);
      });
    };
  }, []);

  const navItems = [
    {
      id: "load1",
      label: "Seamless Testing Execution",
      subHeader: "Quickly set up large-scale performance tests",
      header: "Execution",
      image: "/slpt/seamless-testing-execution.png",
      features: [
        "User-friendly script setup",
        "Real-time control",
        "Multi-test parallelization",
      ],
      description: (
        <p>
          Utilize our user-friendly interface to upload and set up scripts,
          integrating popular open-source tools such as Apache JMeter™,
          Selenium, Gatling, Grinder, Locust, and more. Enjoy real-time control
          over parameters like threads, hits/sec, and arrival rates. Leverage
          our multi-test feature for faster, parallel test cycles and analysis.
        </p>
      ),
    },
    {
      id: "load2",
      label: "Rapid Load Testing",
      subHeader: "Accelerate testing with parallel test execution",
      header: "Acceleration",
      image: "/slpt/rapid-load-testing.png",
      features: [
        "Global user simulation",
        "Cloud provider flexibility",
        "Firewall load generation",
      ],
      description: (
        <p>
          {`SLPT enables simulation of over two million virtual users worldwide. Select AWS, Google, or Azure as your cloud provider. Need testing within your network or cloud? No issue. Employ SLPT's Dockerized private agents to generate load behind your firewall. Installation is swift, facilitating continuous testing from development to production.`}
        </p>
      ),
    },
    {
      id: "load3",
      label: "Enhanced Mobile Integration",
      subHeader: "Improved Mobile Testing with SLPT",
      header: "Mobile Integration",
      image: "/slpt/enhanced-mobile-integration.png",
      features: [
        "Mobile integration excellence",
        "Scalable cloud testing",
        "Authentic traffic simulation",
      ],
      description: (
        <p>
          {`SLPT's performance testing seamlessly integrates with mobile testing for comprehensive user experience evaluation. Coupled with Perfecto, it enables testing of both mobile UX and backend under cloud load, scaling up to two million virtual users. The solution replicates authentic mobile traffic patterns. Experience both products in action with a personalized demo.`}
        </p>
      ),
    },
    {
      id: "load4",
      label: "Automated HTTP Script",
      subHeader: "Scriptless Performance Testing with SLPT",
      header: "HTTP Scripting",
      image: "/slpt/automated-http-script.jpeg",
      features: [
        "Interactive scenario building",
        "Versatile HTTP methods",
        "Efficient script management",
      ],
      description: (
        <p>
          Easily construct testing scenarios interactively, ranging from basic
          single-endpoint tests to intricate multi-step workflows. Choose
          between various HTTP methods like Get, Post, Put, and more. Apply
          assertions on different parameters such as Text, Response time,
          JSONPath, and Regex. Extract and store response data for subsequent
          requests. Set default addresses, global variables, and headers for
          multiple calls. Save and commit created scripts using SLPT after each
          test run.
        </p>
      ),
    },
    {
      id: "load5",
      label: "Dynamic Data Detection",
      subHeader:
        "Guarantee Accurate API Testing with SLPT's Auto Correlation Plugin",
      header: "Dynamic Data",
      image: "/slpt/dynamic-data-detection.jpeg",
      features: [
        "Dynamic parameter detection",
        "Automatic updates",
        "Template collaboration efficiency",
      ],
      description: (
        <p>
          {`SLPT's Auto Correlation feature ensures precise API testing in dynamic environments. This plugin employs advanced algorithms to detect dynamic parameters, eliminating manual updates and saving significant time. Proposed changes are automatically applied, streamlining script preparation for execution. Additionally, users can save correlation rules as templates, enhancing testing efficiency and facilitating collaboration within teams through BlazeMeter's repository integration.`}
        </p>
      ),
    },
  ];

  const handleNavClick = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setTimeout(() => {
      setActiveId(id);
    }, 100);
  };

  return (
    <section>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-6">
            <div className="text-center">
              <h2 style={{ marginTop: "40px", fontSize: "45px" }}>
                Why SLPT <span style={{ color: "#fd035a" }}>Load Test</span>?
              </h2>
              <p style={{ marginBottom: "60px" }}>
                {` Effortlessly upload, configure, and scale performance tests in
                minutes with SLPT's intuitive UI and powerful features.`}
              </p>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-2 buttonlist">
            <ul
              className="nav justify-content-center feature-tab-list-2 mb-0"
              id="nav-tab"
              role="tablist"
            >
              {navItems.map((item) => (
                <li
                  key={item.id}
                  className="nav-item"
                  style={{ margin: "7px" }}
                >
                  <span
                    className=""
                    style={{ cursor: "pointer" }}
                    onClick={() => handleNavClick(item.id)}
                  >
                    {/* <Link href="#!" onClick={() => handleNavClick(item.id)}> */}
                    <div
                      className={`nav-link ${
                        activeId === item.id ? "active" : ""
                      }`}
                      style={{
                        backgroundColor:
                          activeId === item.id
                            ? "#175cff"
                            : "hsla(0, 0%, 85%, .25)",
                        color: activeId === item.id ? "white" : "#575757",
                        border:
                          activeId === item.id
                            ? "2px solid hsla(0, 0%, 85%, .2)"
                            : "#175cff",
                        transform:
                          activeId === item.id ? "scale(1.3)" : "scale(1)",
                        margin: activeId === item.id ? "10px" : "3px",
                      }}
                      aria-selected={activeId === item.id}
                    >
                      {item.label}
                    </div>
                    {/* </Link> */}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-lg-10">
            <div className="scrollhead">
              <div className="container">
                <div
                  className="row"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    width: "100%",
                  }}
                >
                  {navItems.map((item) => (
                    <div
                      key={item.id}
                      className="tab-content-wrapper pt-60 scroll-item"
                      id={item.id}
                    >
                      <div className="row align-items-center">
                        <div className="col-md-6">
                          <div className="text-center mb-5 mb-lg-0">
                            <img
                              src={item.image} // Use the new image property
                              alt="Load Test Image"
                              className="img-fluid"
                              width={497}
                              height={570}
                            />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="tab-right-content">
                            <h3 className="headingfont2 fs-2">
                              <span style={{ fontWeight: "700" }}>
                                {item.label}
                              </span>
                            </h3>
                            <h4 className="headingfont3">
                              <span style={{ fontSize: "20px" }}>
                                {item.subHeader}
                              </span>
                            </h4>
                            {item.description}
                            <ul className="list-unstyled">
                              {item.features.map((feature, index) => (
                                <li key={index}>
                                  <i className="text-primary">
                                    <FaCheck />
                                  </i>
                                  <span>{feature}</span>
                                </li>
                              ))}
                            </ul>
                            <Link href="/about">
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
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoadTestSlpt;
