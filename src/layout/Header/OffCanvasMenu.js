import React from "react";
import Link from "next/link";
import {
  navHomeOne,
} from "../../utils/data";

const OffCanvasMenu = () => {
  return (
    <div className="offcanvas-body">
      <ul className="nav col-12 col-md-auto justify-content-center main-menu">
        <li className="nav-item">
        <Link href="/" >
          <div
            className="nav-link"
            href="#"
            role="button"
            aria-expanded="false"
          >
            Home
          </div>
          </Link>

        </li>
        <li data-bs-dismiss="offcanvas" aria-label="Close">
          <Link href="/services" >
            <div className="nav-link">Services</div>
          </Link>
        </li>
      
      

      
        <li className="nav-item dropdown">
          <a
            className="nav-link dropdown-toggle d-flex justify-content-between"
            href="#"
            role="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            Products
          </a>
          <div className="dropdown-menu border-0 rounded-custom shadow py-0 bg-white">
            <div className="dropdown-grid rounded-custom width-full">
              <div className="dropdown-grid-item">
                {navHomeOne.map((navLink, i) => (
                  <span key={i + 1}>
                    <Link href={navLink.href} >
                      <div
                        className="dropdown-link px-0"
                        data-bs-dismiss="offcanvas"
                        aria-label="Close"
                      >
                        <span className="me-2">{navLink.icon}</span>
                        <span className="drop-title mb-0">
                          {navLink.title}{" "}
                        </span>
                      </div>
                    </Link>
                  </span>
                ))}
              </div>
            
            </div>
          </div>
        </li>
      
        <li data-bs-dismiss="offcanvas" aria-label="Close">
          <Link href="/blogs" >
            <div className="nav-link">Blogs</div>
          </Link>
        </li>
        <li data-bs-dismiss="offcanvas" aria-label="Close">
          <Link href="/about" >
            <div className="nav-link">About</div>
          </Link>
        </li>
      </ul>
      <div className="action-btns mt-4 ps-3">
        {/* <span data-bs-dismiss="offcanvas" aria-label="Close">
          <Link href="/login" >
            <div className="btn btn-outline-primary text-decoration-none me-2">
              Sign In
            </div>
          </Link>
        </span> */}
        <span data-bs-dismiss="offcanvas" aria-label="Close">
          <Link href="/contact-us" >
            <div className="btn btn-primary">Contact Us</div>
          </Link>
        </span>
      </div>
    </div>
  );
};

export default OffCanvasMenu;
