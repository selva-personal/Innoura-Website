import React, { useState } from "react";
import Link from "next/link";

import ModalVideo from "react-modal-video";

export default function HeroFourteen() {
  const [isOpen, setOpen] = useState(false);

  const handleScroll = (e) => {
    e.preventDefault();
    const section = document.getElementById("digi-contact");
    const offset = 200;
    const yOffset =
      section.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top: yOffset, behavior: "smooth" });
  };
  return (
    <section className="digi-hero " style={{ paddingTop: "10px" }}>
      <ModalVideo
        channel="youtube"
        isOpen={isOpen}
        videoId="hAP2QF--2Dg"
        onClose={() => setOpen(false)}
      />
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-5 col-md-6">
            <div className="digi-hero-text mt-5 mt-lg-0">
              <div>
                {/* <span className="span-arrow">Best Digital Agency</span> */}
                {/* <img src="/arro-right.svg" alt="arrow" /> */}
              </div>
              <h1 className="display-5 fw-bold mb-3">
                We help in identifying your system{" "}
                <span className="text-pink"> Performance Bottlenecks </span>
                {/* <span className="text-orange fw-bold"> Brilliants </span> */}
              </h1>
              <p className="m-0">
                Complete performance Engineering, Testing Solutions and Security
                testing
              </p>
              <div className="action-btns mt-4 align-items-center d-block d-sm-flex d-lg-flex d-md-flex">
                <Link href="#digi-contact" onClick={handleScroll}>
                  <div className="btn rounded-pill bg-orange me-3">
                    Let&apos;s Connect
                  </div>
                </Link>
                {/* <a
                  href="#!"
                  onClick={() => setOpen(true)}
                  type="button"
                  className="text-decoration-none popup-youtube d-inline-flex align-items-center watch-now-btn mt-3 mt-lg-0 mt-md-0"
                >
                  <FiPlay className="me-2 text-dark fs-xl" /> How It Works
                </a> */}
              </div>
            </div>
          </div>
          <div className="col-lg-7 cool-md-6">
            <div className="digi-hero-img text-center position-relative mt-5">
              <img
                src="/Hero-Image.png"
                className="img-fluid"
                alt="Hero-Image.png"
                style={{ borderRadius: "20px" }}
              />
              <ul className="list-unstyled d-none d-xl-block">
                <li>
                  <img
                    src="/digital-marketing/hero-shape-1.png"
                    alt="shape"
                    className=""
                  />
                </li>
                <li
                  className=""
                  style={{ marginLeft: "98px", marginBottom: "183px" }}
                >
                  <img
                    src="/digital-marketing/hero-shape-2_2.png"
                    alt="shape"
                    style={{ borderRadius: "15px" }}
                  />
                </li>
                <li>
                  <img src="/digital-marketing/hero-shape-3.png" alt="shape" />
                </li>
                <li>
                  <img src="/digital-marketing/hero-shape-4.png" alt="shape" />
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
