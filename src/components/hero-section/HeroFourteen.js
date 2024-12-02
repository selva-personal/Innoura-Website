import React, { useState, useEffect } from "react";
import Link from "next/link";
import ModalVideo from "react-modal-video";
import styles from "./style.module.css";

export default function HeroFourteen() {
  const [isOpen, setOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleScroll = (e) => {
    e.preventDefault();
    const section = document.getElementById("digi-contact");
    const offset = 200;
    const yOffset =
      section.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top: yOffset, behavior: "smooth" });
  };

  const spanContent = [
    {
      text: "\u00A0 \u00A0 \u00A0 \u00A0 \u00A0 \u00A0 \u00A0 Your",
      highlight: "\u00A0On-Demand managed \u00A0 \u00A0 \u00A0 \u00A0 \u00A0 staging Environment",
    },
    {
      text: "identifying your systems",
      highlight: "\u00A0 Performance Bottlenecks",
    },
  ];

  const paragraphContent = [
    "Streamline your development process with our customizable,\u00A0 \u00A0 \u00A0 \u00A0 \u00A0 \u00A0\u00A0 \u00A0 \u00A0 on-demand managed staging environments today.",
    "Complete performance Engineering, Testing Solutions, and Security testing.",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % spanContent.length);
        setTimeout(() => setIsAnimating(false), 750);
      }, 750);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="digi-hero" style={{ paddingTop: "10px" }}>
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
              <h1
                className={`display-5 fw-bold mb-3 ${
                  isAnimating ? styles.slideUp : ""
                }`}
              >
                We help in <span>{spanContent[currentIndex].text}</span>
                <span className="text-pink">
                  {spanContent[currentIndex].highlight}
                </span>
              </h1>
              <p className={`m-0 ${isAnimating ? styles.slideUp : ""}`}>
                {paragraphContent[currentIndex]}
              </p>
              <div className="action-btns mt-4 align-items-center d-block d-sm-flex d-lg-flex d-md-flex">
                <Link href="#digi-contact" onClick={handleScroll}>
                  <div className="btn rounded-pill bg-orange me-3">
                    Let&apos;s Connect
                  </div>
                </Link>
              </div>
            </div>
          </div>
          <div className="col-lg-7 cool-md-6">
            <div className="digi-hero-img text-center position-relative mt-5">
              <img
                src="/innouraHeroImage.png"
                className="img-fluid"
                alt="innouraHeroImage"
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
