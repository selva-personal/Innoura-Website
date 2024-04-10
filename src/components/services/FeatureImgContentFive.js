/* eslint-disable @next/next/no-img-element */
import React from "react";
import Link from "next/link";
import SectionTitle from "../common/SectionTitle";
import { FaCheckCircle, FaRegUser } from "react-icons/fa";
import { BsArrowRight, BsShieldCheck, BsWatch } from "react-icons/bs";
import Image from "next/image";
import { service_list } from "@utils/data";

const FeatureImgContentFive = ({ service }) => {
  const content = service_list?.find((x) => x.title === service);
  return (
    //   <section className="feature-section pb-120 pt-20">
    //   <div className="container">
    //     <div className="row align-items-lg-center justify-content-center">
    //       <div className="col-lg-12 order-lg-2 mb-7 mb-lg-0">

    //         <ul className="list-unstyled d-flex flex-wrap list-two-col">
    //           <li>
    //             <span>
    //               <i className="fal fa-2x text-primary mb-4">
    //                 <FaRegUser />
    //               </i>
    //             </span>
    //             <h3 className="h5">Capacity Planning</h3>
    //             <p>Evaluating infrastructure needs based on projected traffic patterns.</p>
    //           </li>
    //           <li>
    //             <span>
    //               <i className="fal fa-2x text-primary mb-4">
    //                 <BsWatch />
    //               </i>
    //             </span>
    //             <h3 className="h5">Load Testing</h3>
    //             <p>Simulating real-world loads to test systems under high traffic.</p>
    //           </li>
    //           <li>
    //             <span>
    //               <i className="fal fa-2x text-primary mb-4">
    //                 <BsWatch />
    //               </i>
    //             </span>
    //             <h3 className="h5">Performance Monitoring</h3>
    //             <p>Ongoing analysis of system performance to ensure optimal operation.</p>
    //           </li>
    //           <li>
    //             <span>
    //               <i className="fal fa-2x text-primary mb-4">
    //                 <BsWatch />
    //               </i>
    //             </span>
    //             <h3 className="h5">Performance optimization</h3>
    //             <p>Tweaking systems to improve speed and efficiency.</p>
    //           </li>
    //           <li>
    //             <span>
    //               <i className="fal fa-2x text-primary mb-4">
    //                 <BsWatch />
    //               </i>
    //             </span>
    //             <h3 className="h5">Scalability Solutions</h3>
    //             <p>Designing systems to scale seamlessly with increased demand.</p>
    //           </li>
    //         </ul>
    //       </div>

    //     </div>
    //   </div>
    // </section>
    <section className="work-process pt-60 pb-120">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-10 col-lg-6">
            <div className="section-heading text-center">
              <h4 className="h5 text-primary">Process</h4>
              <h2>We Follow Our Work Process</h2>
              <p>
                Conveniently mesh cooperative services via magnetic outsourcing.
                Dynamically grow functionalized value whereas accurate
                e-commerce.{" "}
              </p>
            </div>
          </div>
        </div>
        <div className="row d-flex align-items-center justify-content-center">
         
          {content?.types?.map((x) => {
            return (
              <div className="col-md-6 col-lg-4">
                <div className="process-card text-center px-4 py-lg-5 py-4 rounded-custom shadow-hover mb-2 mb-lg-0">
                  <div className="process-icon border border-light bg-custom-light rounded-custom p-3">
                    <span className="h2 mb-0 text-primary fw-bold">1</span>
                  </div>
                  <h3 className="h5">{x.name}</h3>
                  <p className="mb-0">{x.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeatureImgContentFive;
