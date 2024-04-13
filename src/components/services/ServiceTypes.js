/* eslint-disable @next/next/no-img-element */
import React from "react";
import Link from "next/link";
import SectionTitle from "../common/SectionTitle";
import { FaCheckCircle, FaRegUser } from "react-icons/fa";
import { BsArrowRight, BsShieldCheck, BsWatch } from "react-icons/bs";
import Image from "next/image";
import { service_list } from "@utils/data";
import { FcApproval, FcEngineering } from "react-icons/fc";

const ServiceTypes = ({ service }) => {
  const content = service_list?.find((x) => x.title === service);
  return (
    // <section className="work-process pt-60 pb-120">
    //   <div className="container">
    //     <div className="row justify-content-center">
    //       <div className="col-md-10 col-lg-6">
    //         <div className="section-heading text-center">
    //           <h4 className="h5 text-primary">Process</h4>
    //           <h2>We Follow Our Work Process</h2>
    //           <p>
    //             Conveniently mesh cooperative services via magnetic outsourcing.
    //             Dynamically grow functionalized value whereas accurate
    //             e-commerce.{" "}
    //           </p>
    //         </div>
    //       </div>
    //     </div>
    //     <div className="row d-flex align-items-center justify-content-center">

    //       {content?.types?.map((x) => {
    //         return (
    //           <div className="col-md-6 col-lg-4">
    //             <div className="process-card text-center px-4 py-lg-5 py-4 rounded-custom shadow-hover mb-2 mb-lg-0">
    //               <div className="process-icon border border-light bg-custom-light rounded-custom p-3">
    //                 <span className="h2 mb-0 text-primary fw-bold"><FcApproval /></span>
    //               </div>
    //               <h3 className="h5">{x.name}</h3>
    //               <p className="mb-0">{x.description}</p>
    //             </div>
    //           </div>
    //         );
    //       })}
    //     </div>
    //   </div>
    // </section>
    <section className="mk-integration bg-white ptb-120">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-6">
            <div className="mk-title text-center">
              <span className="mk-subtitle fw-bold">Core Features</span>
              <h2 className="mk-heading mb-0 mt-3">
                Integrated with 20+ Quiety Used Software
              </h2>
            </div>
          </div>
        </div>
        <div className="mt-5">
          <div className="row d-flex align-items-center justify-content-center">
            {
              content?.types?.map((x) =>{
                return(
                  <div className="col-md-6 col-lg-4 mt-5">
                  <div className="mk-app-single d-flex align-items-center p-3">
                    <span className="icon-wrapper d-inline-flex align-items-center justify-content-center flex-shrink-0 rounded instagram">
                      {/* <img
                        src="/icons/instagram.svg"
                        alt="instagram"
                        className="img-fluid"
                      /> */}
                      <FcEngineering />
                    </span>
                    <div className="ms-3">
                      <h6 className="mk-heading mb-1">{x.name}</h6>
                      <p className="mb-0 fs-sm">
                        {x.description}
                      </p>
                    </div>
                  </div>
                </div>
                )
              })
            }
          
          
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceTypes;
