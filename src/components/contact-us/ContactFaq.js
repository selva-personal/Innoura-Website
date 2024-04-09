import React from "react";
import Link from "next/link";
import { FaCodeBranch, FaMicrophone } from "react-icons/fa";
import { BiCopyright, BiPlayCircle } from "react-icons/bi";
import {
  HiOutlineClipboardCheck,
  HiOutlineClipboardList,
} from "react-icons/hi";

import SectionTitle from "../common/SectionTitle";
import {faqQuestions} from "@utils/data"
const ContactFAQ = () => {
  return (
    <section className="faq-section ptb-120 bg-light">
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-lg-8 col-12">
          <div className="section-heading text-center">
            <h4 className="h5 text-primary">FAQ</h4>
            <h2>Frequently Asked Questions</h2>
            <p>
              Completely whiteboard top-line channels and fully tested value.
              Competently generate testing procedures before visionary
              maintainable growth strategies for maintainable.
            </p>
          </div>
        </div>
      </div>
      <div className="row justify-content-center">
        <div className="col-lg-7 col-12">
          <div className="accordion faq-accordion" id="accordionExample">
            {
                faqQuestions?.map((x,i) =>{
                    return(
                        <div className={i===0 ? "accordion-item border border-2 active" :"accordion-item border border-2"}>
                        <h5 className="accordion-header" id={`faq-${i+1}`}>
                          <button
                            className={i===0 ? "accordion-button":"accordion-button collapsed"}
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target={`#collapse-${i+1}`}
                            aria-expanded={i===0 ? "true":"false"}
                          >
                           {x.question}
                          </button>
                        </h5>
                        <div
                          id={`collapse-${i+1}`}
                          className={i===0 ?"accordion-collapse collapse show":"accordion-collapse collapse"}
                          aria-labelledby={`faq-${i+1}`}
                          data-bs-parent="#accordionExample"
                        >
                          <div className="accordion-body">
                          {x.answer}
                          </div>
                        </div>
                      </div>
                    )
                })
            }
           
            
          </div>
        </div>
      </div>
    </div>
  </section>
  );
};

export default ContactFAQ;
