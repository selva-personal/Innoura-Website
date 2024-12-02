import React, { useState, useEffect } from "react";
import Image from "next/image";
import { pricingData } from "../../utils/data";

const PricingOne = ({ ptClass }) => {
  const [isMobile, setIsMobile] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const updateView = () => setIsMobile(window.innerWidth <= 576);
    updateView();
    window.addEventListener("resize", updateView);
    return () => window.removeEventListener("resize", updateView);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % pricingData.length);
    }, 3000); 
    return () => clearInterval(interval);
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

  const handleIndicatorClick = (index) => {
    setActiveIndex(index);
  };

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

        <div id="pricingCarousel" className="carousel slide">
          {/* Carousel Items */}
          <div className="carousel-inner">
            {groupedData.map((group, groupIndex) => (
              <div
                className={`carousel-item ${
                  Math.floor(activeIndex / cardsPerSlide) === groupIndex
                    ? "active"
                    : ""
                }`}
                key={groupIndex}
              >
                <div className="row">
                  {group.map((pricing, itemIndex) => (
                    <div
                      key={itemIndex}
                      className={`col-12 ${isMobile ? "" : "col-lg-4"}`}
                    >
                      <div
                        className={`position-relative single-pricing-wrap rounded-custom ${
                          activeIndex === groupIndex * cardsPerSlide + itemIndex
                            ? "bg-gradient"
                            : "bg-white"
                        } custom-shadow p-5 mb-4`}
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
        </div>
        {/* Carousel Indicators */}
        <div className="carousel-indicators">
            {groupedData.map((_, indicatorIndex) => (
              <button
                key={indicatorIndex}
                type="button"
                data-bs-target="#pricingCarousel"
                data-bs-slide-to={indicatorIndex}
                className={
                  Math.floor(activeIndex / cardsPerSlide) === indicatorIndex
                    ? "active"
                    : ""
                }
                aria-current={
                  Math.floor(activeIndex / cardsPerSlide) === indicatorIndex
                    ? "true"
                    : ""
                }
                aria-label={`Slide ${indicatorIndex + 1}`}
                onClick={() => handleIndicatorClick(indicatorIndex * cardsPerSlide)} 
                style={{ filter: "invert(50%) brightness(60%)" }}
              ></button>
            ))}
          </div>
      </div>
    </section>
  );
};

export default PricingOne;
