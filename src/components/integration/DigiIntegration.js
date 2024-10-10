import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper";
import Link from "next/link";
import { FiArrowRight, FiArrowLeft } from "react-icons/fi";
import style from "./style.module.css";
import SectionTitle from "@components/common/SectionTitle";

export default function DigiIntegration() {
  const swiperOption = {
    slidesPerView: 1,
    loop: true,
    speed: 700,
    autoplay: {
      delay: 2000,
    },
    navigation: {
      nextEl: ".digi-nav-control .swiper-button-next",
      prevEl: ".digi-nav-control .swiper-button-prev",
    },
  };
  return (
   <></>
    // <section
    //   className="digi-integration bg-dark position-relative"
    //   style={{
    //     background: "url('/page-header-bg.svg')no-repeat center bottom",
    //   }}
    // >
    //   <div className="digi-testimonial">
    //     <div className="container">
    //       <div className="row justify-content-center">
    //         <div className="col-lg-6">
    //           <div className="text-center mb-5">
    //             <div>
    //               <span className="span-arrow text-pink">
    //                 Customer Feedback
    //               </span>
    //               <img
    //                 src="/arro-right.svg"
    //                 className="img-fluid"
    //                 alt="arrow"
    //               />
    //             </div>
    //             <h2 className="text-dark">
    //               Hear what our <span className="text-pink">amazing</span>{" "}
    //               customers say
    //             </h2>
    //           </div>
    //         </div>
    //       </div>
    //       <div className="row justify-content-center">
    //         <div className="col-lg-7">
    //           <div className="position-relative">
    //             <Swiper
    //               {...swiperOption}
    //               modules={[Navigation]}
    //               className="digi-testimonial-wrapper"
    //             >
    //               <SwiperSlide>
    //                 <div className="d-md-flex align-items-center digi-testimonial-single border bg-white shadow-lg">
    //                   <div className="text-center text-md-start">
    //                     <img
    //                       src="customer-feedback/businessman_optimized.jpg"
    //                       className={`me-md-4 mb-4 mb-md-0 ${style.AvatarBorderRadius}`}
    //                       alt="Person"
    //                     />
    //                   </div>
    //                   <div>
    //                     <h5 className="mb-3">
    //                       {"Shift Left Performance Testing"}
    //                     </h5>
    //                     <p>
    //                       Implementing Shift Left Performance Testing has been a
    //                       pivotal change for our team. As a Team Lead, I can
    //                       confidently say that it has not only enhanced our
    //                       product quality but also fostered a culture of
    //                       accountability among developers. We catch issues
    //                       before they escalate, which saves us time and
    //                       resources.
    //                     </p>
    //                     <h6 className="m-0">Madhan.M</h6>
    //                     <span className="text-orange fs-sm text-muted">
    //                       Team Lead
    //                     </span>
    //                   </div>
    //                 </div>
    //               </SwiperSlide>
    //               <SwiperSlide>
    //                 <div className="d-md-flex align-items-center digi-testimonial-single border bg-white shadow-lg">
    //                   <div className="text-center text-md-start">
    //                     <img
    //                       src="customer-feedback/businessman_optimized.jpg"
    //                       className={`me-md-4 mb-4 mb-md-0 ${style.AvatarBorderRadius}`}
    //                       alt="Person"
    //                     />
    //                   </div>
    //                   <div>
    //                     <h5 className="mb-3">{"Continuous Profiling"}</h5>
    //                     <p>
    //                       Using continuous profiling has transformed our
    //                       approach to performance optimization. As a Senior
    //                       Software Engineer, I can now identify and address
    //                       performance bottlenecks as they occur, rather than
    //                       waiting for post-deployment feedback. This has led to
    //                       a more efficient development process and happier
    //                       users.
    //                     </p>
    //                     <h6 className="m-0">Saranya. K</h6>
    //                     <span className="text-orange fs-sm text-muted">
    //                       Senior Software Engineer
    //                     </span>
    //                   </div>
    //                 </div>
    //               </SwiperSlide>
    //               <SwiperSlide>
    //                 <div className="d-md-flex align-items-center digi-testimonial-single border bg-white shadow-lg">
    //                   <div className="text-center text-md-start">
    //                     <img
    //                       src="customer-feedback/businessman_optimized.jpg"
    //                       className={`me-md-4 mb-4 mb-md-0 ${style.AvatarBorderRadius}`}
    //                       alt="Person"
    //                     />
    //                   </div>
    //                   <div>
    //                     <h5 className="mb-3">{"Java Memory Optimizer"}</h5>
    //                     <p>
    //                       Since we started using the Java Memory Optimizer, our
    //                       application’s memory usage has become much more
    //                       efficient. As a Team Lead, I can attest to the
    //                       positive impact it has had on our deployment cycles
    //                       and overall system stability. It’s a must-have for any
    //                       serious Java development team.
    //                     </p>
    //                     <h6 className="m-0">Pravin. S.</h6>
    //                     <span className="text-orange fs-sm text-muted">
    //                       Team Lead
    //                     </span>
    //                   </div>
    //                 </div>
    //               </SwiperSlide>
    //             </Swiper>
    //             <div className="digi-nav-control">
    //               <span className="swiper-button-prev shadow-sm">
    //                 <i>
    //                   <FiArrowLeft />
    //                 </i>
    //               </span>
    //               <span className="swiper-button-next shadow-sm">
    //                 <i>
    //                   <FiArrowRight />
    //                 </i>
    //               </span>
    //             </div>
    //           </div>
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    //   <div className="container">
    //     <div className="row justify-content-center">
    //       <div className="col-lg-3">
    //         <div className="int-icons position-relative">
    //           <ul className="list-unstyled mb-0 d-none d-lg-block">
    //             <li>
    //               <img src="/digital-marketing/int-icon/fa.svg" alt="icon" />
    //             </li>
    //             <li>
    //               <img src="/digital-marketing/int-icon/fi.svg" alt="icon" />
    //             </li>
    //             <li>
    //               <img src="/digital-marketing/int-icon/slack.svg" alt="icon" />
    //             </li>
    //             <li>
    //               <img src="/digital-marketing/int-icon/inst.svg" alt="icon" />
    //             </li>
    //             <li>
    //               <img src="/digital-marketing/int-icon/er.svg" alt="icon" />
    //             </li>
    //             <li>
    //               <img
    //                 src="/digital-marketing/int-icon/google.svg"
    //                 alt="icon"
    //               />
    //             </li>
    //           </ul>
    //         </div>
    //       </div>
    //       <div className="col-lg-6">
    //         <div className="text-center">
    //           <div>
    //             <span className="span-arrow text-pink">
    //               Intergration Software
    //             </span>
    //             <img src="/arro-right.svg" alt="arrow" />
    //           </div>
    //           <h2 className="mb-4">
    //             Intergrated with 20+ Widely Used Software
    //           </h2>
    //           <div>
    //             <Link href="/contact-us">
    //               <div className="btn rounded-pill btn-primary me-3 mb-3">
    //                 {" "}
    //                 Get in touch
    //               </div>
    //             </Link>
    //             <Link href="/integrations">
    //               <div className="btn rounded-pill btn-outline-light mb-3">
    //                 Browse all integration
    //               </div>
    //             </Link>
    //           </div>
    //         </div>
    //       </div>
    //       <div className="col-lg-3">
    //         <div className="int-icons position-relative">
    //           <ul className="list-unstyled mb-0 d-none d-lg-block">
    //             <li>
    //               <img src="/digital-marketing/int-icon/slash.svg" alt="icon" />
    //             </li>
    //             <li>
    //               <img src="/digital-marketing/int-icon/tree.svg" alt="icon" />
    //             </li>
    //             <li>
    //               <img src="/digital-marketing/int-icon/drive.svg" alt="icon" />
    //             </li>
    //             <li>
    //               <img src="/digital-marketing/int-icon/in.svg" alt="icon" />
    //             </li>
    //             <li>
    //               <img src="/digital-marketing/int-icon/star.svg" alt="icon" />
    //             </li>
    //             <li>
    //               <img src="/digital-marketing/int-icon/twi.svg" alt="icon" />
    //             </li>
    //           </ul>
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </section>
  );
}
