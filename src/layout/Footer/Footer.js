import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import Swal from "sweetalert2";
import {
  footerPrimaryPages,
  footerPages,
  footerTemplate,
} from "../../utils/data";

const Footer = ({ footerLight, style, footerGradient }) => {
  const [email, setEmail] = useState("");

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) {
      Swal.fire("Please enter a valid email address.");
      return;
    }

    try {
      const response = await fetch("https://innoura.com/api/getEmail", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const result = await response.json();

      if (response.ok) {
        Swal.fire({
          icon: "success",
          title: "Subscribed!",
          text: "Thank you for subscribing.",
        });
        setEmail("");
      } else {
        Swal.fire({
          icon: "error",
          title: "Oops!",
          text: result.message || "Something went wrong. Please try again.",
        });
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Network Error",
        text: "Could not connect to the server. Please try again later.",
      });
    }
  };

  return (
    <footer className="footer-section">
      <div
        className={`footer-top ptb-100 ${
          footerLight ? "footer-light" : "bg-dark"
        } ${footerGradient ? "bg-gradient" : ""}  text-white`}
        style={style}
      >
        <div className="container-xl p-lg-4">
          <div className="row justify-content-xl-between">
            <div className="col-md-8 col-lg-4 mb-md-4 mb-lg-0">
              <div className="footer-single-col">
                {/* <div className="footer-single-col mb-4"> */}
                {footerLight ? (
                  <Image
                    width={113}
                    height={36}
                    src="/innoura-logo.png"
                    alt="logo"
                    className="img-fluid logo-white"
                  />
                ) : (
                  <img
                    width={141}
                    height={64}
                    src="/logo/Innoura-logo-white.svg"
                    alt="logo"
                    style={{ marginBottom: "20px" }}
                    // className="img-fluid logo-color"
                  />
                )}
                {/* </div> */}
                <p>
                  Our latest news, articles, and resources, we will sent to your
                  inbox weekly.
                </p>

                <form
                  className="newsletter-form position-relative d-block d-lg-flex d-md-flex"
                  onSubmit={handleSubscribe}
                >
                  <input
                    type="email"
                    className="input-newsletter form-control me-2"
                    placeholder="Enter your email"
                    name="email"
                    required
                    autoComplete="off"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <input
                    type="submit"
                    value="Subscribe"
                    data-wait="Please wait..."
                    className="btn btn-primary mt-3 mt-lg-0 mt-md-0"
                  />
                </form>
                {/* <div className="ratting-wrap mt-4">
                  <h6 className="mb-0">10/10 Overall rating</h6>
                  <Rating />
                </div> */}
              </div>
            </div>
            <div className="col-md-12 col-lg-7 mt-4 mt-md-0 mt-lg-0">
              <div className="row">
                <div className="col-md-4 col-lg-4 mt-4 mt-md-0 mt-lg-0">
                  <div className="footer-single-col">
                    <h3>Primary Pages</h3>
                    <ul className="list-unstyled footer-nav-list mb-lg-0">
                      {footerPrimaryPages.map((primaryPage, i) => (
                        <li key={i + 1}>
                          <Link href={primaryPage.href}>
                            <div className="text-decoration-none">
                              {" "}
                              {primaryPage.title}
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="col-md-4 col-lg-4 mt-4 mt-md-0 mt-lg-0">
                  <div className="footer-single-col">
                    <h3>Contact Us</h3>
                    <ul className="list-unstyled footer-nav-list mb-lg-0">
                      {footerPages.map((page, i) => (
                        <li key={i + 1}>
                          <div>
                            <div className="text-decoration-none">
                              {" "}
                              <div
                                style={{
                                  display: "flex",
                                  gap: "5px",
                                  lineHeight: "25px",
                                  marginBottom: "10px",
                                }}
                              >
                                <div className="">{page.icon}</div>
                                <div
                                  className=""
                                  style={{
                                    display: "flex",
                                    flexDirection: "column",
                                  }}
                                >
                                  {page.title}
                                  {page.title2}
                                  <br></br>
                                  {page.title3}
                                </div>
                              </div>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="col-md-4 col-lg-4 mt-4 mt-md-0 mt-lg-0">
                  <div className="footer-single-col" style={{ width: "100%" }}>
                    <h3>Our Locations</h3>
                    <ul className="list-unstyled footer-nav-list mb-lg-0">
                      {footerTemplate.map((template, i) => (
                        <li key={i + 1}>
                          <Link href={template.href}>
                            <div className="text-decoration-none">
                              {template.title}
                              {template.image}
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`footer-bottom ${footerLight ? "footer-light" : "bg-dark"} ${
          footerGradient ? "bg-gradient" : ""
        } text-white py-4`}
      >
        <div className="container">
          <div className="row justify-content-between align-items-center">
            <div className="col-md-7 col-lg-7">
              <div className="copyright-text">
                <p className="mb-lg-0 mb-md-0">
                  © {new Date().getFullYear()} Innoura Technologies Pvt Ltd. All
                  rights reserved.
                  <a
                    href="https://themetags.com/"
                    className="text-decoration-none"
                  ></a>
                </p>
              </div>
            </div>
            <div className="col-md-4 col-lg-4">
              <div className="footer-single-col text-start text-lg-end text-md-end">
                <ul className="list-unstyled list-inline footer-social-list mb-0">
                  <li className="list-inline-item fad fa-2x ">
                    <Link href="https://www.facebook.com/profile.php?id=61555696344471">
                      <div>
                        <FaFacebook />
                      </div>
                    </Link>
                  </li>
                  <li className="list-inline-item fad fa-2x ">
                    <Link href="https://www.instagram.com/">
                      <div>
                        <FaInstagram />
                      </div>
                    </Link>
                  </li>
                  <li className="list-inline-item fad fa-2x ">
                    <Link href="https://www.linkedin.com/company/innoura-technologies/">
                      <div>
                        <FaLinkedin />
                      </div>
                    </Link>
                  </li>
                  <li className="list-inline-item">
                    {/* <Link href="#" >
                          <div>
                            <FaGithub />
                          </div>
                        </Link> */}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default dynamic(() => Promise.resolve(Footer), { ssr: false });
