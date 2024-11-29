import React, { useEffect, useState } from "react";
// import Image from "next/image";
import Link from "next/link";
import { HiMenu, HiOutlineX } from "react-icons/hi";
import mobileLogo from "../../../public/logo/innouraLogo_1.png";

import OffCanvasMenu from "./OffCanvasMenu";
import { navHomeOne } from "../../utils/data";
import dynamic from "next/dynamic";

import { useRouter } from "next/router";
const Navbar = ({ navDark, insurance, classOption }) => {
  const [scroll, setScroll] = useState(0);
  const [headerTop, setHeaderTop] = useState(0);
  const router = useRouter();
  useEffect(() => {
    const stickyheader = document.querySelector(".main-header");
    setHeaderTop(stickyheader.offsetTop);
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleScroll = () => {
    setScroll(window.scrollY);
  };

  return (
    <header
      className={`main-header ${
        navDark ? "position-absolute" : ""
      } w-100 ${classOption} ${
        insurance && "ins-header main-header w-100 z-10"
      }`}
    >
      <nav
        className={`navbar navbar-expand-xl z-50 ${
          navDark ? "navbar-dark" : "navbar-light"
        } sticky-header ${scroll > headerTop ? "affix" : ""}`}
      >
        <div className="container d-flex align-items-center justify-content-lg-between position-relative">
          <Link href="/">
            <div className="navbar-brand d-flex align-items-center mb-md-0 text-decoration-none">
              {scroll > headerTop || !navDark ? (
                <div style={{ width: "60%" }}>
                  <img
                    style={{ width: "142px", height: "55px" }}
                    src="/logo/innouraLogo.png"
                    alt="innouraLogo"
                    className="logo-color"
                  />
                </div>
              ) : (
                <div style={{ width: "60%" }}>
                  <img
                    style={{ width: "142px", height: "55px" }}
                    src="/logo/innouraLogo.png"
                    alt="logo"
                    className="logo-white"
                  />
                </div>
              )}
            </div>
          </Link>
          <button
            className="navbar-toggler position-absolute right-0 border-0"
            id="#offcanvasWithBackdrop"
            role="button"
          >
            <span
              data-bs-toggle="offcanvas"
              data-bs-target="#offcanvasWithBackdrop"
              aria-controls="offcanvasWithBackdrop"
            >
              <HiMenu />
            </span>
          </button>
          <div className="clearfix"></div>
          <div className="collapse navbar-collapse justify-content-center">
            <ul className="nav col-12 col-md-auto justify-content-center main-menu">
              <li className="nav-item">
                <Link href="/">
                  <div
                    className={
                      window.location.pathname == "/"
                        ? "nav-link text-primary"
                        : "nav-link"
                    }
                  >
                    Home
                  </div>
                </Link>
              </li>

              <li>
                <Link href="/services">
                  <div
                    className={
                      window.location.pathname.includes("services")
                        ? "nav-link text-primary"
                        : "nav-link"
                    }
                  >
                    {" "}
                    Services
                  </div>
                </Link>
              </li>

              <li className="nav-item dropdown " style={{ marginTop: "11px" }}>
                <a
                  className="headernavbardrop  dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  style={{
                    color:
                      window.location.pathname.includes(
                        "shift-left-perf-testing"
                      ) ||
                      window.location.pathname.includes("java-profiler") ||
                      window.location.pathname.includes(
                        "java-memory-optimizer"
                      ) ||
                      window.location.pathname.includes("continuous-profiling")
                        ? "rgba(var(--bs-primary-rgb)"
                        : "#575757",
                  }}
                >
                  Products
                </a>
                <div className="dropdown-menu border-0 rounded-custom shadow py-0 bg-white">
                  <div className="dropdown-grid rounded-custom width-full">
                    <div className="dropdown-grid-item">
                      {/* <h6 className="drop-heading">Different Home</h6> */}
                      {navHomeOne.map((navH, i) => (
                        <span key={i + 1}>
                          <Link href={navH.href}>
                            <div
                              className="dropdown-link"
                              style={{ display: "flex" }}
                            >
                              <span className="demo-list bg-primary rounded text-white fw-bold">
                                {i + 1}
                              </span>
                              <span className="dropdown-info mb-0">
                                <span className="drop-title">{navH.title}</span>
                                {/* <span>{navH.info}</span> */}
                              </span>
                            </div>
                          </Link>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </li>

              <li>
                <Link href="/blogs">
                  <div
                    className={
                      router.pathname.includes("blogs")
                        ? "nav-link text-primary"
                        : "nav-link"
                    }
                  >
                    Blogs
                  </div>
                </Link>
              </li>

              <li>
                <Link href="/about">
                  <div
                    className={
                      window.location.pathname.includes("about")
                        ? "nav-link text-primary"
                        : "nav-link"
                    }
                  >
                    About
                  </div>
                </Link>
              </li>
            </ul>
          </div>

          <div className="action-btns text-end me-5 me-lg-0 d-none d-md-block d-lg-block">
            {/* <Link href="/login" >
              <div className ="btn btn-link text-decoration-none me-2">
               Sign In 
              </div>
            </Link> */}
            <Link href="/contact-us">
              <div
                className={
                  insurance
                    ? "ins-btn ins-primary-btn"
                    : "btn rounded-pill bg-orange me-3"
                }
              >
                Contact Us
              </div>
            </Link>
          </div>

          <div
            className="offcanvas offcanvas-end d-xl-none"
            tabIndex="-1"
            id="offcanvasWithBackdrop"
          >
            <div
              className="offcanvas-header d-flex align-items-center mt-4"
              style={{ display: "flex", justifyContent: "space-between" }}
            >
              <Link href="/">
                <div className="d-flex align-items-center mb-md-0 text-decoration-none">
                  <img
                    width={121}
                    height={36}
                    src={mobileLogo.src}
                    alt="InnouraLogo"
                    className="img-fluid ps-2"
                  />
                </div>
              </Link>
              <button
                type="button"
                className="close-btn text-danger"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              >
                <HiOutlineX />
              </button>
            </div>

            <OffCanvasMenu />
          </div>
        </div>
      </nav>
    </header>
  );
};

export default dynamic(() => Promise.resolve(Navbar), { ssr: false });
