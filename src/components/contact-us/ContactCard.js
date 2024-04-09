import React from "react";
import {
  BsFillChatSquareTextFill,
  BsFillEnvelopeFill,
  BsTelephoneInbound,
} from "react-icons/bs";
import { FaLocationDot } from "react-icons/fa6";
import { MdPhoneCallback } from "react-icons/md";
const ContactCard = () => {
  return (
    <section className="contact-promo ptb-120">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-3 col-md-6 mt-4 mt-lg-0">
            <div className="contact-us-promo p-5 bg-white rounded-custom custom-shadow text-center d-flex flex-column h-100">
              <span className="fad fa-3x text-primary">
                <BsFillEnvelopeFill />
              </span>
              <div className="contact-promo-info mb-4">
                <h5>Email Us</h5>
                <p>
                  Simple drop us an email at{" "}
                  <strong>hellothemetags@gmail.com</strong>
                  and you will receive a reply within 24 hours
                </p>
              </div>
              <a
                href="mailto:hellothemetags@gmail.com"
                className="btn btn-primary mt-auto"
              >
                Email Us
              </a>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 mt-4 mt-lg-0">
            <div className="contact-us-promo p-5 bg-white rounded-custom custom-shadow text-center d-flex flex-column h-100">
              <span className="fad fa-3x text-primary">
                <MdPhoneCallback />
              </span>
              <div className="contact-promo-info mb-4">
                <h5>Give us a call</h5>
                <p>
                  Give us a ring.Our Experts are standing by{" "}
                  <strong>Monday to Saturday</strong> from
                  <strong>10am to 6pm IST.</strong>
                </p>
              </div>
              <a href="tel:+91 4447835097" className="btn btn-link mt-auto">
                +91 4447835097
              </a>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 mt-4 mt-lg-0">
            <div className="contact-us-promo p-5 bg-white rounded-custom custom-shadow text-center d-flex flex-column h-100">
              <span className="fad fa-3x text-primary">
                <FaLocationDot />
              </span>
              <div className="contact-promo-info mb-4">
                <h5>Singapore</h5>
                <p>
                  Innoura Technologies Pvt Ltd, <br />Temsasek Boulevard, Suntec Tower
                  2, #09-01 Singapore 038989.
                </p>
              </div>
              {/* <a
                className="btn btn-link mt-auto"
                href="https://maps.google.com/?q=Innoura%20Technologies%20Pvt%20Ltd%209%20Temsasek%20Boulevard,%20Suntec%20Tower%202,%20%2309-01%20Singapore%20038989"
                target="_blank"
              >
                Google Map
              </a> */}
            </div>
          </div>
          <div className="col-lg-3 col-md-6 mt-4 mt-lg-0">
            <div className="contact-us-promo p-5 bg-white rounded-custom custom-shadow text-center d-flex flex-column h-100">
              <span className="fad fa-3x text-primary">
                <FaLocationDot />
              </span>

              <div className="contact-promo-info mb-4">
                <h5>India</h5>
                <p>
                  Innoura Technologies Pvt Ltd,<br /> Tek tower, No 11, <br />Ground Floor,
                  Raji Gandhi Salai(OMR), Thoraipakkam, Chennai - 600097
                </p>
              </div>
              {/* <a
                href="http://maps.google.com/?q=Innoura Technologies Pvt Ltd, Tek tower, No 11, Ground Floor, Raji Gandhi Salai(OMR), Thoraipakkam, Chennai 600097"
                target="_blank"
                className="btn btn-link mt-auto"
              >
                Google Map
              </a> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCard;
