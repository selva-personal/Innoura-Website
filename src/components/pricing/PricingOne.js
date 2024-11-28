import React, { useState, useEffect } from "react";
import Image from "next/image";
import { pricingData } from "../../utils/data";
// import styles from "./style.module.css";

const PricingOne = ({ ptClass }) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const updateView = () => setIsMobile(window.innerWidth <= 576);
    updateView(); 
    window.addEventListener("resize", updateView); 
    return () => window.removeEventListener("resize", updateView);
  }, []);

  const cardsPerSlide = isMobile ? 1 : 3;

  const groupedData = pricingData.reduce((result, item, index) => {
    const groupIndex = Math.floor(index / cardsPerSlide);
    if (!result[groupIndex]) {
      result[groupIndex] = [];
    }
    result[groupIndex].push(item);
    return result;
  }, []);

  return (
    <section
      className={`pricing-section pb-80 position-relative z-2 ${
        ptClass ? ptClass : ""
      }`}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-10">
            <div className="section-heading text-center mt-5">
              <h2>
                Benefits Of<span className="text-orange"> TestFlexi</span>
              </h2>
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
            {groupedData.map((group, index) => (
              <div
                className={`carousel-item ${index === 0 ? "active" : ""}`}
                key={index}
              >
                <div className="row">
                  {group.map((pricing, i) => (
                    <div
                      key={i}
                      className={`col-12 ${isMobile ? "" : "col-lg-4"}`}
                    >
                      <div
                        className={`position-relative single-pricing-wrap rounded-custom ${pricing.bgColor} custom-shadow p-5 mb-4`}
                      >
                        <div className="pricing-header mb-32">
                          <h3
                            className={`package-name ${pricing.textColor} d-block fs-4`}
                          >
                            {pricing.title}
                          </h3>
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
<br ></br>
          <div className="carousel-indicators">
            {groupedData.map((_, index) => (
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
            ))}
          </div>

          {!isMobile && (
            <>
              {/* <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#pricingCarousel"
                data-bs-slide="prev"
              >
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
              </button>
              <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#pricingCarousel"
                data-bs-slide="next"
              >
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
              </button> */}
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default PricingOne;
