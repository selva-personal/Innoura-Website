import React, { useEffect, useRef, useState } from "react";
import style from "./style.module.css";
// import Link from "next/link";

export default function DigiWhyChoose() {
  const [count, setCount] = useState(0);
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);
  const [count3, setCount3] = useState(0);

  const targetCount = 150;
  const targetCount1 = 100;
  const targetCount2 = 90;
  const targetCount3 = 200;

  const increment = Math.ceil(targetCount / 100); // Adjust the increment value as needed
  const increment1 = Math.ceil(targetCount1 / 100);
  const increment2 = Math.ceil(targetCount2 / 100);
  const increment3 = Math.ceil(targetCount3 / 100);

  const counterRef = useRef(null);

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: "0px",
      threshold: 0.5,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          startCountAnimation();
          observer.unobserve(entry.target);
        }
      });
    }, options);

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => {
      if (counterRef.current) {
        observer.unobserve(counterRef.current);
      }
    };
  }, []);

  const startCountAnimation = () => {
    const interval = setInterval(() => {
      if (count < targetCount) {
        setCount((prevCount) => {
          const nextCount = prevCount + increment;
          return nextCount > targetCount ? targetCount : nextCount;
        });
      } else {
        clearInterval(interval);
      }
    }, 20);
    const interval1 = setInterval(() => {
      if (count1 < targetCount1) {
        setCount1((prevCount) => {
          const nextCount = prevCount + increment1;
          return nextCount > targetCount1 ? targetCount1 : nextCount;
        });
      } else {
        clearInterval(interval1);
      }
    }, 20);
    const interval2 = setInterval(() => {
      if (count2 < targetCount2) {
        setCount2((prevCount) => {
          const nextCount = prevCount + increment2;
          return nextCount > targetCount2 ? targetCount2 : nextCount;
        });
      } else {
        clearInterval(interval2);
      }
    }, 20);
    const interval3 = setInterval(() => {
      if (count3 < targetCount3) {
        setCount3((prevCount) => {
          const nextCount = prevCount + increment3;
          return nextCount > targetCount3 ? targetCount3 : nextCount;
        });
      } else {
        clearInterval(interval3);
      }
    }, 20);
  };

  return (
    <section className="digi-why pt-120">
      <div className="container">
        <div className="row align-content-center justify-content-between">
          <div className="col-lg-6 col-md-12">
            <div className="digi-why-left">
              <img
                src="home-choose/why-choose-us.jpg"
                className={`shadow img-fluid ${style.imgRadius}`}
                alt="why-choose-us"
              />
              {/* <img src="/d-girl-w-p.png" className="img-fluid" alt="Girl" /> */}
              <ul className="list-unstyled d-none d-md-block">
                <li>
                  {/* <img
                    src="/home-choose/image.png" 
                    className="img-fluid"
                    alt="shape"
                  /> */}
                </li>
                <li>
                  <img
                    src="/home-choose/home.png"
                    className="img-fluid"
                    alt="home"
                  />
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-6 col-md-12">
            <div className="digi-why-right pt-4 mt-5">
              {/* <div>
                <span className="span-arrow">Why Choose Us</span>
                <img src="/arro-right.svg" className="img-fluid" alt="arrow" />
              </div> */}
              <h2 className="" style={{ fontSize: "45px" }}>
                Why <span style={{ color: "rgb(253, 3, 90)" }}>Working</span>{" "}
                With Us?
              </h2>
              <p>
                {/* Compellingly orchestrate resource sucking leadership skills
                without collaborative technology. Holisticly pontificate
                resource maximizing imperatives after world-class Globally
                communicate effective schemas without low-risk materials.
                Interactively transition tactical fabricate corporate
                meta-services . */}
                Enhance performance testing with early defect detection, unified
                team, flexible operations, metrics-driven governance. Boost
                revenue, productivity, uptime, and competitive edge. Deliver
                zero-defect systems, accelerate user experience, and streamline
                time-to-market.
              </p>
              {/* <Link href='/blogs' >
                                <div className="btn-gradient-sqr">BLOG BUTTON</div>
                            </Link>
                            <Link href='/contact-us' >
                                <div className="btn-gradient-sqr">CONTACT BUTTON</div>
                            </Link> */}

              {/* <div>
                <ul className="list-unstyled mb-0 mt-5">
                  <li className="d-flex p-3 align-items-center" 
            ref={counterRef}
                  
                  >
                    <div className="me-3">
                      <img src="/icons/dw-i-1.svg" alt="icon" />
                    </div>
                    <div>
                      <h4 className="mb-0">{count}+</h4>
                      <span>Happy Customer</span>
                    </div>
                  </li>
                  <li className="pe-4 d-flex p-3 align-items-center"
                  
            ref={counterRef}
                  
                  >
                    <div className="me-3">
                      <img
                        src="/icons/dw-i-2.svg"
                        className="img-fluid"
                        alt="icon"
                      />
                    </div>
                    <div>
                      <h4 className="mb-0">{count1}+</h4>
                      <span>Succesfull Project</span>
                    </div>
                  </li>
                  <li className="pe-4 d-flex p-3 align-items-center" 
            ref={counterRef}
                  
                  >
                    <div className="me-3">
                      <img
                        src="/icons/dw-i-3.svg"
                        className="img-fluid"
                        alt="icon"
                      />
                    </div>
                    <div>
                      <h4 className="mb-0">{count2}+</h4>
                      <span> Team Member</span>
                    </div>
                  </li>
                  <li className="pe-4 d-flex p-3 align-items-center"   
            ref={counterRef}
                  
                  >
                    <div className="me-3">
                      <img
                        src="/icons/dw-i-4.svg"
                        className="img-fluid"
                        alt="icon"
                      />
                    </div>
                    <div>
                      <h4 className="mb-0">{count}%</h4>
                      <span>Customer Satisfaction</span>
                    </div>
                  </li>
                </ul>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
