import React from "react";
// import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";
// import { BsShieldCheck } from "react-icons/bs";
// import {  FaFingerprint } from "react-icons/fa";
import Circle from "@components/common/Circle";

const JmoThree = () => {
  const handleScroll = (e) => {
    e.preventDefault();
    const section = document.getElementById("digi-contact");
    const offset = 200;
    const yOffset =
      section.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top: yOffset, behavior: "smooth" });
  };
  return (
    <>
      <section className="why-choose-us " style={{ marginTop: "100px" }}>
        <div className="container">
          <div className="row justify-content-lg-between align-items-center">
            <div className="col-lg-5 col-12">
              <div className="why-choose-content">
                <div className="icon-box rounded-custom bg-primary shadow-sm d-inline-block">
                  <span className="fas text-white">
                    <img src="/jmo/log-analyser.png" alt="log-analyser" />
                  </span>
                </div>
                <h2 style={{ fontSize: "40px", whiteSpace: "nowrap" }}>
                  Automated GC Log Analysis
                </h2>
                <p>
                  In today&apos;s modern landscape, Garbage Collection logs
                  continue to be scrutinized through labor-intensive manual
                  methods. This entails reaching out to an Operations engineer,
                  who then shares the application&apos;s GC logs via email,
                  followed by the manual upload of these logs to a GC analysis
                  tool. Subsequently, the analysis requires personal expertise
                  and attention.
                </p>
                <p>
                  Misfortunately, there remains a lack of automated means for
                  proactive Garbage Collection log analysis. This means
                  analyzing the GC logs of multiple JMOs simultaneously becomes
                  an insurmountable challenge due to the sheer tedium involved.
                  To address this issue, we&apos;ve developed a API tailored for
                  Garbage Collection log analysis. With just one line of code,
                  users can instantly access comprehensive analysis of all their
                  GC logs, simplifying the entire process significantly.
                </p>

                <a
                  className="read-more-link text-decoration-none tracking-wider"
                  href="#digi-contact"
                  onClick={handleScroll}
                >
                  <div className="read-more-link text-decoration-none">
                    Inquire Now
                    <i>
                      <FiArrowRight />
                    </i>
                  </div>
                </a>
              </div>
            </div>
            <div className="col-lg-6 col-12">
              <div className="feature-img-holder mt-4 mt-lg-0 mt-xl-0">
                <img
                  style={{ borderRadius: "20px" }}
                  width={636}
                  height={464}
                  // layout="responsive"
                  src="/jmo/automated-gc-log-analysis.png"
                  className="img-fluid"
                  alt="automated-gc-log-analysis.png"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="image-feature pt-60 pb-120">
        <div className="container">
          <div className="row justify-content-between align-items-center">
            <div className="col-lg-5 col-12 order-lg-1">
              <div className="feature-img-content">
                <div className="icon-box rounded-custom bg-primary shadow-sm d-inline-block">
                  <span className="fal text-white">
                    <img src="/jmo/robust-jmo.png" alt="robust-jmo" />
                  </span>
                </div>
                <h2 style={{ fontSize: "40px", whiteSpace: "nowrap" }}>
                  Robust JMO GC Log Analyzer
                </h2>
                <p>
                  Depending on the GC algorithm, Java version, JMO provider, and
                  memory arguments provided, the format of the GC log will vary.
                  GCeasy stands as the pioneering online GC log analyzer in the
                  industry, capable of analyzing GC logs regardless of their
                  format.
                </p>
                <ul className="pricing-feature-list list-unstyled">
                  <li>
                    <div style={{ display: "flex" }}>
                      <div>
                        <Circle />
                      </div>

                      <div>
                        {" "}
                        Serial GC, Parallel GC, CMS GC, G1 GC, Z GC, Shenandoah
                        GC, Zing GC, and Jstat are supported.
                      </div>
                    </div>
                  </li>
                  <li>
                    <div style={{ display: "flex" }}>
                      <div>
                        <Circle />
                      </div>

                      <div>Java versions from 1.2 to 22 are compatible.</div>
                    </div>
                  </li>
                  <li>
                    <div style={{ display: "flex" }}>
                      <div>
                        <Circle />
                      </div>

                      <div>
                        {" "}
                        JVM providers including Oracle, IBM, HP, Azul, and
                        OpenJDK are supported.
                      </div>
                    </div>
                  </li>
                  <li>
                    <div style={{ display: "flex" }}>
                      <div>
                        <Circle />
                      </div>

                      <div>
                        {" "}
                        Android GC logs, such as Dalvik GC Log and Android
                        Runtime (ART) GC Log, are compatible.
                      </div>
                    </div>
                  </li>
                  <li>
                    <div style={{ display: "flex" }}>
                      <div>
                        <Circle />
                      </div>

                      <div> Unified GC logging format is supported.</div>
                    </div>
                  </li>
                  <li>
                    <div style={{ display: "flex" }}>
                      <div>
                        <Circle />
                      </div>

                      <div> All types of memory settings are accommodated.</div>
                    </div>
                  </li>
                </ul>

                <a
                  href="#digi-contact"
                  className="read-more-link text-decoration-none d-block mt-4 tracking-wider"
                  onClick={handleScroll}
                >
                  <div className="read-more-link text-decoration-none">
                    Inquire Now
                    <i>
                      <FiArrowRight />
                    </i>
                  </div>
                </a>
              </div>
            </div>
            <div className="col-lg-6 col-12 order-lg-0">
              <div className="feature-img-holder mt-4 mt-lg-0 mt-xl-0">
                <img
                  style={{ borderRadius: "20px" }}
                  width={636}
                  height={492}
                  // layout="responsive"
                  src="/jmo/robust-jmo-gc-log-analyzer.png"
                  className="img-fluid"
                  alt="robust-jmo-gc-log-analyzer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default JmoThree;
