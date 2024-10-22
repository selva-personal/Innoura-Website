import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

export default function DigiContact() {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone_number: "",
    subject: "",
    company: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // Real-time validation
    validateField(name, value);
  };

  const handlePhoneChange = (value) => {
    setFormData({ ...formData, phone_number: value });
  };

  const validateField = (name, value) => {
    let tempErrors = { ...errors };

    switch (name) {
      case "first_name":
        tempErrors.first_name = value ? "" : "First Name is required";
        break;
      case "last_name":
        tempErrors.last_name = value ? "" : "Last Name is required";
        break;
      case "email":
        tempErrors.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
          ? ""
          : "Email is not valid";
        break;
      case "subject":
        tempErrors.subject = value ? "" : "Subject is required";
        break;
      default:
        break;
    }

    setErrors(tempErrors);
  };

  const validate = () => {
    let tempErrors = {};
    tempErrors.first_name = formData.first_name ? "" : "First Name is required";
    tempErrors.last_name = formData.last_name ? "" : "Last Name is required";
    tempErrors.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
      ? ""
      : "Email is not valid";
    tempErrors.subject = formData.subject ? "" : "Subject is required";
    setErrors(tempErrors);
    return Object.values(tempErrors).every((x) => x === "");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      try {
        const response = await axios.post(
          "https://encipherhealth.com/api/sendMessage",
          formData
        );
        console.log("Response:", response.data);

        Swal.fire({
          icon: "success",
          title: "Message submitted successfully!",
        });

        setFormData({
          first_name: "",
          last_name: "",
          email: "",
          phone_number: "",
          subject: "",
          company: "",
          message: "",
        });
        return response;
      } catch (error) {
        console.error("Error:", error);

        Swal.fire({
          icon: "error",
          title: "Message submission failed!",
        });
      }
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="digi-contact"
      className="digi-contact pt-60 pb-120 tracking-wider"
    >
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 col-md-12">
            <div className="digi-contact-left">
              <div>
                <span className="span-arrow">Best Your website</span>
                <img src="/arro-right.svg" alt="arrow" />
              </div>
              <h2 className="mb-3">
                Get in touch <span className="text-orange">Today!</span>
              </h2>
              <p>
                Get in touch to explore how we can enhance software performance
                through AI, elevate user experience, and drive business success.
              </p>
              <ul className="d-flex list-unstyled d-flex flex-wrap list-two-col mb-0 mt-5">
                <li className="pe-4">
                  <div className="bg-white contact-box mb-4 mb-md-0">
                    <img src="/icons/c-i-1.svg" alt="icon" />
                    <h4 className="h5">Email Address</h4>
                    <p className="fw-bold">contactus@innoura.com</p>
                  </div>
                </li>
                <li>
                  <div className="bg-white contact-box">
                    <img src="/icons/c-i-2.svg" alt="icon" />
                    <h4 className="h5">Phone</h4>
                    <p className="fw-bold">+91 444 783 5097</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-6 col-md-12">
            <div className="digi-contact-form-bg2 position-relative">
              <ul className="list-unstyled d-none d-xl-block m-0 ulClass">
                <li className="firstLi"></li>
                <li className="lastLi"></li>
              </ul>
              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <input
                        type="text"
                        name="first_name"
                        className="form-control"
                        placeholder="First Name"
                        value={formData.first_name}
                        onChange={handleChange}
                      />
                      {errors.first_name && (
                        <span className="text-danger">{errors.first_name}</span>
                      )}
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <input
                        type="text"
                        name="last_name"
                        className="form-control"
                        placeholder="Last Name"
                        value={formData.last_name}
                        onChange={handleChange}
                      />
                      {errors.last_name && (
                        <span className="text-danger">{errors.last_name}</span>
                      )}
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <input
                        type="email"
                        name="email"
                        className="form-control"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                      />
                      {errors.email && (
                        <span className="text-danger">{errors.email}</span>
                      )}
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <PhoneInput
                        inputStyle={{
                          height: "50px",
                          width: "100%",
                          border: "2px solid rgba(11, 22, 63, 0.12)",
                        }}
                        country={"us"}
                        value={formData.phone_number}
                        onChange={handlePhoneChange}
                        inputClass="form-control"
                        placeholder="Phone Number"
                        enableSearch={true}
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <input
                        type="text"
                        name="subject"
                        className="form-control"
                        placeholder="Subject"
                        value={formData.subject}
                        onChange={handleChange}
                      />
                      {errors.subject && (
                        <span className="text-danger">{errors.subject}</span>
                      )}
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <input
                        type="text"
                        name="company"
                        className="form-control"
                        placeholder="Company Name"
                        value={formData.company}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div className="mb-3">
                      <textarea
                        style={{ resize: "none" }}
                        name="message"
                        rows="5"
                        className="form-control"
                        placeholder="Your Message"
                        value={formData.message}
                        onChange={handleChange}
                      ></textarea>
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <button
                      type="submit"
                      className="btn rounded-pill bg-orange me-3"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Submitting..." : "Send Message"}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
