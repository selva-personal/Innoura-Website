/* eslint-disable @next/next/no-img-element */
import React from "react";


import SectionTitle from "../components/common/SectionTitle";

const WhyMatrixContProfiling = ({ bgWhite }) => {
  return (
  
      <section
        className={`promo-section ptb-120 ${
          bgWhite ? "bg-white" : "bg-light"
        } `}
     
      >
        <div className="container" >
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
            <div className="col-md-6 col-lg-4 mt-4 mt-lg-0 mt-md-0">
              <div className="bg-dark p-5 text-center d-flex flex-column h-100 rounded-custom">
                <div className="promo-card-info mb-4">
                  <h3 className="display-5 fw-bold mb-4 text-white">
                    {/* <i className="far text-warning me-2">
                      <FaFingerprint className="mb-3" />
                    </i>{" "} */}
                    5x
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
            <div className="col-md-6 col-lg-4 mt-4 mt-lg-0 mt-md-0">
              <div className="bg-dark p-5 text-center d-flex flex-column h-100 rounded-custom">
                <div className="promo-card-info mb-4">
                  <h3 className="display-5 fw-bold mb-4 text-white">
                    {/* <i className="far text-warning me-2">
                      <FaRegPaperPlane className="mb-3" />
                    </i>{" "} */}
                    5k
                  </h3>
                  <h4> Less CPU Utilization Optimization</h4>
                  <p className="text-white">
                  Lowering CPU usage by a substantial factor{" "}
                  </p>
                </div>
              
              </div>
            </div>
            <div className="col-md-6 col-lg-4 mt-4 mt-lg-0">
              <div className="bg-dark p-5 text-center d-flex flex-column h-100 rounded-custom">
                <div className="promo-card-info mb-4">
                  <h3 className="display-5 fw-bold mb-4 text-white">
                    {/* <i className="far text-warning me-2">
                      <FiPieChart className="mb-3" />
                    </i> */}
                   60%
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
