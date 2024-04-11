import { service_faq, service_list } from "@utils/data";
import React from "react";

export default function ServiceFAQ({ service }) {
  const content = service_faq?.find((x) => x.key === service);
console.log("conetntion", content)
  return (
    <section
      className="game-faq ptb-100"
      style={{ backgroundColor: "#0f0f0f" }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <div className="text-center mb-5">
              <h2 className="mb-3 text-white">Our Most Common Question.</h2>
              <p className="m-0 text-off-white">
                Whether hosting community forums, an online store, or even a
                blog, this platform is built to meet and surpass expectations.{" "}
              </p>
            </div>
          </div>
        </div>
        <div className="row align-items-center">
          <div className="col-lg-6 col-md-12">
            <div className="game-faq-img mb-5 mb-lg-0 text-center text-lg-start">
              <img
                src="/questions.png"
                alt="illustration"
                className="img-fluid"
              />
            </div>
          </div>
          <div className="col-lg-6 col-md-12">
            <div className="game-accordion">
              <div
                className="accordion accordion-flush"
                id="accordionFlushExample"
              >
                {content?.questions?.map((x,i) => {
                  return (
                    <div className="accordion-item">
                      <h2 className="accordion-header" id={`flush-heading${i}`}>
                        <button
                          className="accordion-button collapsed shadow-none"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target={`#flush-collapse${i}`}
                          aria-expanded="false"
                          aria-controls={`flush-collapse${i}`}
                        >
                          {x.question}
                        </button>
                      </h2>
                      <div
                        id={`flush-collapse${i}`}
                        className="accordion-collapse collapse"
                        aria-labelledby={`flush-heading${i}`}
                        data-bs-parent="#accordionFlushExample"
                      >
                        <div className="accordion-body">
                          <p className="text-off-white m-0">{x.answer}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
               
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
