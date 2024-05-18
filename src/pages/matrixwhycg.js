/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useRef, useState } from "react";


import SectionTitle from "../components/common/SectionTitle";

const WhyMatrixContProfiling = ({ bgWhite }) => {
  const [count, setCount] = useState(0);
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);
 

  const targetCount = 150;
  const targetCount1 = 100;
  const targetCount2 = 90;


  const increment = Math.ceil(targetCount / 100); // Adjust the increment value as needed
  const increment1 = Math.ceil(targetCount1 / 100);
  const increment2 = Math.ceil(targetCount2 / 100);
 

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
    
  };



  return (
  
      <section
        className={`promo-section ptb-120 ${
          bgWhite ? "bg-white" : "bg-light"
        } `}
     
      >
        <div className="container"  >
          <div className="row justify-content-center">
            <div className="col-md-10 col-lg-6">
              <SectionTitle
                title="Our Customers Get Results"
                description="Progressively deploy market positioning catalysts for change
                  and technically sound. Authoritatively with
                  backward-compatible e-services."
                centerAlign
              />
            </div>
          </div>
          <div className="row">
            <div className="col-md-6 col-lg-4 mt-4 mt-lg-0 mt-md-0" ref={counterRef}>
              <div className="bg-dark p-5 text-center d-flex flex-column h-100 rounded-custom">
                <div className="promo-card-info mb-4">
                  <h3 className="display-5 fw-bold mb-4 text-white">
                    {/* <i className="far text-warning me-2">
                      <FaFingerprint className="mb-3" />
                    </i>{" "} */}
                    {count}x
                  </h3>
                  <h4>Response Time Improvement</h4>
                  <p className="text-white">
                  Achieving a significant reduction in application response time{" "}
                  </p>
                </div>
                {/* <div className="mt-auto">
                  <img
                    src="/clients/client-logo-4.svg"
                    width="120"
                    alt="clients"
                    className="img-fluid me-auto customer-logo"
                  />
                </div> */}
              </div>
            </div>
            <div className="col-md-6 col-lg-4 mt-4 mt-lg-0 mt-md-0" ref={counterRef}>
              <div className="bg-dark p-5 text-center d-flex flex-column h-100 rounded-custom">
                <div className="promo-card-info mb-4">
                  <h3 className="display-5 fw-bold mb-4 text-white">
                    {/* <i className="far text-warning me-2">
                      <FaRegPaperPlane className="mb-3" />
                    </i>{" "} */}
                    {count1}k
                  </h3>
                  <h4> Less CPU Utilization Optimization</h4>
                  <p className="text-white">
                  Lowering CPU usage by a substantial factor{" "}
                  </p>
                </div>
              
              </div>
            </div>
            <div className="col-md-6 col-lg-4 mt-4 mt-lg-0" ref={counterRef}>
              <div className="bg-dark p-5 text-center d-flex flex-column h-100 rounded-custom">
                <div className="promo-card-info mb-4">
                  <h3 className="display-5 fw-bold mb-4 text-white">
                    {/* <i className="far text-warning me-2">
                      <FiPieChart className="mb-3" />
                    </i> */}
                   {count2}%
                  </h3>
                  <h4> Enhancement in Memory Usage </h4>
                  <p className="text-white">
                  Improvement in memory consumption efficiency{" "}
                  </p>
                </div>
                {/* <div className="mt-auto">
                  <img
                    src="/clients/client-logo-3.svg"
                    width="120"
                    alt="clients"
                    className="img-fluid me-auto customer-logo"
                  />
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </section>
   
  );
};

export default WhyMatrixContProfiling;
