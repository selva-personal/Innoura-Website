import React from "react";
// import  { useState } from "react";
// import { RiRecordCircleFill } from "react-icons/ri";
// import axios from "axios";
// import Swal from "sweetalert2";

const EmailSUNContProfiling = () => {
  // const [email, setEmail] = useState("");
  // const [error, setError] = useState("");
  // const [isSubmitting, setIsSubmitting] = useState(false);

  // const validateEmail = (email) => {
  //   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  //   return emailRegex.test(email);
  // };

  // const handleChange = (e) => {
  //   setEmail(e.target.value);
  //   if (error) {
  //     setError("");
  //   }
  // };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   if (!email) {
  //     setError("Email is required");
  //     return;
  //   }
  //   if (!validateEmail(email)) {
  //     setError("Please enter a valid email address");
  //     return;
  //   }

  //   setIsSubmitting(true);
  //   try {
  //     const response = await axios.post(
  //       "https://encipherhealth.com/api/getEmail",
  //       { email }
  //     );
  //     console.log("Response:", response.data);

  //     Swal.fire({
  //       icon: "success",
  //       title: "Subscribed Successfully!",
  //     });

  //     setEmail("");
  //   } catch (error) {
  //     console.error("Error:", error);

  //     Swal.fire({
  //       icon: "error",
  //       title: "Subscription failed!",
  //     });
  //   }
  //   setIsSubmitting(false);
  // };

  return (
   <>
   <br />
   </>
    // <section className="pb-120 featurestopspace">
    //   <div className="container">
    //     <div
    //       className="bg-dark ptb-60 px-5 position-relative overflow-hidden rounded-custom"
    //       style={{
    //         background: "url('/page-header-bg.svg')no-repeat center bottom",
    //       }}
    //     >
    //       <div className="row justify-content-center">
    //         <div className="col-lg-8 col-md-9">
    //           <div className="subscribe-info-wrap text-center position-relative z-2">
    //             <div className="section-heading">
    //               <h4 className="h5 text-warning">
    //                 {/* For Latest News &amp; Update */}
    //                 To Enhance the Performance of your Application
    //               </h4>
    //               <h2>Ready to Elevate Your Application Performance?</h2>
    //               <p>
    //                 Experience peak application performance with Innoura&apos;s
    //                 Continuous Profiling - your pathway to optimization
    //                 excellence.
    //               </p>
    //             </div>
    //             <div className="form-block-banner mw-60 m-auto mt-5">
    //               <form
    //                 id="email-form2"
    //                 name="email-form"
    //                 className="subscribe-form d-flex"
    //                 onSubmit={handleSubmit}
    //               >
    //                 <input
    //                   type="email"
    //                   className="form-control me-2"
    //                   name="Email"
    //                   data-name="Email"
    //                   placeholder="Enter your email"
    //                   id="Email2"
    //                   value={email}
    //                   onChange={handleChange}
    //                   required
    //                 />
    //                 <input
    //                   type="submit"
    //                   value={isSubmitting ? "Please wait..." : "Join!"}
    //                   className="btn btn-primary"
    //                   disabled={isSubmitting}
    //                 />
    //               </form>
    //               {error && <div className="text-danger mt-2">{error}</div>}
    //             </div>
    //             <ul className="nav justify-content-center subscribe-feature-list mt-3">
    //               <li className="nav-item">
    //                 <span>
    //                   <i className="fad text-primary me-2">
    //                     <RiRecordCircleFill />
    //                   </i>
    //                   Don’t worry we won’t send you spam
    //                 </span>
    //               </li>
    //             </ul>
    //           </div>
    //         </div>
    //       </div>
    //       <div className="bg-circle rounded-circle circle-shape-1 position-absolute bg-dark-light left-5"></div>
    //     </div>
    //   </div>
    // </section>
  );
};

export default EmailSUNContProfiling;
