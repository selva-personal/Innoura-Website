import React from "react";
import Image from "next/image";
// import Link from "next/link";
// import { BsCalendar2Check, BsCalendarX, BsCreditCard } from "react-icons/bs";

// import Circle from "../common/Circle";
import { pricingData } from "../../utils/data";


const PricingOne = ({ ptClass }) => {
  return (
    <section
      className={`pricing-section pb-80  position-relative z-2  ${
        ptClass ? ptClass : ""
      }`}
    >
      <div className="container">
        <div>
          <div className="row justify-content-center">
            <div className="col-lg-6 col-md-10">
              <div className="section-heading text-center mt-5">
                {/* <h4 className="h5 text-primary">Pricing</h4> */}
                <h2>
                  Benefits Of<span className="text-orange"> TestFlexi</span>
                </h2>
              </div>
            </div>
          </div>
        </div>
        <div
          id="pricingCarousel"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          {/* Carousel Items */}
          <div className="carousel-inner">
            {pricingData
              .reduce((result, pricing, index) => {
                const groupIndex = Math.floor(index / 3);
                if (!result[groupIndex]) {
                  result[groupIndex] = [];
                }
                result[groupIndex].push(pricing);
                return result;
              }, [])
              .map((group, index) => (
                <div
                  className={`carousel-item ${index === 0 ? "active" : ""}`}
                  key={index}
                >
                  <div className="row">
                    {group.map((pricing, i) => (
                      <div key={i} className="col-lg-4 col-md-6">
                        <div
                          className={`position-relative single-pricing-wrap rounded-custom ${pricing.bgColor} custom-shadow p-5 mb-4`}
                        >
                          <div className="pricing-header mb-32">
                            <h3
                              className={`package-name ${pricing.textColor} d-block fs-4`}
                            >
                              {pricing.title}
                            </h3>
                            <h4 className="display-6 fw-semi-bold">
                              {/* {pricing.price} */}
                              {/* <span>{pricing.time}</span> */}
                            </h4>
                          </div>
                          <div className="pricing-info mb-4">
                            <p className="fs-6">{pricing.desc}</p>
                          </div>
                          {pricing.shape && (
                            <div
                              className={`dot-shape-bg position-absolute z--1 ${pricing.shape}`}
                            >
                              <Image
                                width={258}
                                height={258}
                                src="/shape/dot-big-square.svg"
                                alt="shape"
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </div>
        {/* Carousel Indicators */}
        <div className="carousel-indicators">
          {Array.from(
            { length: Math.ceil(pricingData.length / 3) },
            (_, index) => (
              <button
                type="button"
                data-bs-target="#pricingCarousel"
                data-bs-slide-to={index}
                className={index === 0 ? "active" : ""}
                aria-current={index === 0 ? "true" : ""}
                aria-label={`Slide ${index + 1}`}
                key={index}
                style={{ filter: "invert(50%) brightness(60%)" }}
              ></button>
            )
          )}
        </div>
        <div>
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#pricingCarousel"
            data-bs-slide="prev"
          >
            <span
              className="carousel-control-prev-icon"
              aria-hidden="true"
              style={{ filter: "invert(50%) brightness(60%)" }}
            ></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#pricingCarousel"
            data-bs-slide="next"
          >
            <span
              className="carousel-control-next-icon"
              aria-hidden="true"
              style={{ filter: "invert(50%) brightness(60%)" }}
            ></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default PricingOne;
