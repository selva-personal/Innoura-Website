/* eslint-disable @next/next/no-img-element */
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import styles from "./style.module.css";

const Customer = ({ gray }) => {
  const logos = [
    "/clients/4370_Health.png",
    "/clients/microsoft.png",
    "/clients/western_digital.png",
    "/clients/Encipher.png",
    "/clients/Alpine.png",
    "/clients/247_Health.png",
    // "/clients/4370_Health.png",
    // "/clients/microsoft.png",
  ];
  return (
    <>
      {gray ? (
        <div className="customer-section pb-120 bg-dark">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-8 col-12">
                <ul className="customer-logos-grid text-center list-unstyled mb-0">
                  <li>
                    <img
                      src="/clients/client-logo-1.svg"
                      width="150"
                      alt="clients logo"
                      className="img-fluid customer-logo p-1 p-md-2 p-lg-3 m-auto"
                    />
                  </li>
                  <li>
                    <img
                      src="/clients/client-logo-2.svg"
                      width="150"
                      alt="clients logo"
                      className="img-fluid customer-logo p-1 p-md-2 p-lg-3 m-auto"
                    />
                  </li>
                  <li>
                    <img
                      src="/clients/client-logo-3.svg"
                      width="150"
                      alt="clients logo"
                      className="img-fluid customer-logo p-1 p-md-2 p-lg-3 m-auto"
                    />
                  </li>
                  <li>
                    <img
                      src="/clients/client-logo-4.svg"
                      width="150"
                      alt="clients logo"
                      className="img-fluid customer-logo p-1 p-md-2 p-lg-3 m-auto"
                    />
                  </li>
                  <li>
                    <img
                      src="/clients/client-logo-5.svg"
                      width="150"
                      alt="clients logo"
                      className="img-fluid customer-logo p-1 p-md-2 p-lg-3 m-auto"
                    />
                  </li>
                  <li>
                    <img
                      src="/clients/client-logo-6.svg"
                      width="150"
                      alt="clients logo"
                      className="img-fluid customer-logo p-1 p-md-2 p-lg-3 m-auto"
                    />
                  </li>
                  <li>
                    <img
                      src="/clients/client-logo-7.svg"
                      width="150"
                      alt="clients logo"
                      className="img-fluid customer-logo p-1 p-md-2 p-lg-3 m-auto"
                    />
                  </li>
                  <li>
                    <img
                      src="/clients/client-logo-8.svg"
                      width="150"
                      alt="clients logo"
                      className="img-fluid customer-logo p-1 p-md-2 p-lg-3 m-auto"
                    />
                  </li>
                </ul>
                <p className="text-center mt-5 mb-0">
                  Trusted More than 25,00+ Companies Around the World
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className={`${styles.customerSection} pb-100`}>
          <br />
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-8 col-12 mt-5">
                <h2 style={{ textAlign: "center" }}>
                Our <span style={{ color: "#fd035a" }}>Trusted</span> Partners</h2>
                <Swiper
                  modules={[Navigation, Autoplay]}
                  navigation={false}
                  autoplay={{ delay: 3000, disableOnInteraction: false }}
                  loop
                  spaceBetween={16}
                  slidesPerView={3}
                  className={styles.swiperWrapper}
                >
                  {logos.map((logo, index) => (
                    <SwiperSlide key={index}>
                      <div className={styles.swiperSlide}>
                        <img
                          src={logo}
                          alt={`client logo ${index + 1}`}
                          className={`img-fluid ${
                            gray ? styles.customerLogoGray : styles.customerLogo
                          }`}
                        />
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Customer;
