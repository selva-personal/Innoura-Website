import React from 'react';
import Image from 'next/image';
import {
  FaBezierCurve,
  FaCheckCircle,
  FaCog,
  FaFingerprint,
} from 'react-icons/fa';

const FeatureImgContentTwo = ({ bgWhite }) => {
  return (
    <section className={`feature-section-two ptb-120 ${
      bgWhite ? 'bg-white' : 'bg-light'
    } `}>
      <div className="container">
        <div className="row align-items-center justify-content-center">
          <div className="col-lg-6 col-md-12">
            <div className="section-heading">
              <h4 className="h5 text-primary">Our Values</h4>
              <h2>The Core Values that Drive Everything</h2>
              <p>
              Boost productivity, speed time-to-market, and ensure robust performance with streamlined engineering and governance.
              </p>
              <ul className="list-unstyled mt-5">
                <li className="d-flex align-items-start mb-4">
                  <div className="icon-box bg-primary rounded me-4">
                    <span className="fas text-white">
                      <FaBezierCurve className="fa-lg" />
                    </span>
                  </div>
                  <div className="icon-content">
                    <h3 className="h5">Improved Productivity</h3>
                    <p>
                    Achieve up to 30% increase in productivity through accelerator tools, reduced performance testing cycles, and a streamlined engineering process.
                    </p>
                  </div>
                </li>
                <li className="d-flex align-items-start mb-4">
                  <div className="icon-box bg-danger rounded me-4">
                    <span className="fas text-white">
                      <FaFingerprint className="fa-lg" />
                    </span>
                  </div>
                  <div className="icon-content">
                    <h3 className="h5">Enhanced Performance and Time-to-Market</h3>
                    <p>
                    Gain a competitive edge with faster time-to-market, optimized solutions for deployment, and continuous improvement for high-performing systems.
                    </p>
                  </div>
                </li>
                <li className="d-flex align-items-start mb-4">
                  <div className="icon-box bg-dark rounded me-4">
                    <span className="fas text-white">
                      <FaCog className="fa-lg" />
                    </span>
                  </div>
                  <div className="icon-content">
                    <h3 className="h5">Robust Performance Testing and Governance</h3>
                    <p>
                    Ensure optimized solutions with zero performance testing defects, early detection of issues, and a unified team approach to performance testing and engineering.

                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-6 col-md-7">
            <div className="feature-img-wrap position-relative d-flex flex-column align-items-end">
              <ul className="img-overlay-list list-unstyled position-absolute">
                <li className="d-flex align-items-center bg-white rounded shadow-sm p-3">
                  <FaCheckCircle className="fas fa-2x me-2 text-primary mb-1" />
                  <h6 className="mb-0">Create a Free Account</h6>
                </li>
                <li className="d-flex align-items-center bg-white rounded shadow-sm p-3">
                  <FaCheckCircle className="fas fa-2x me-2 text-primary mb-1" />
                  <h6 className="mb-0">Install Our Tracking Pixel</h6>
                </li>
                <li className="d-flex align-items-center bg-white rounded shadow-sm p-3">
                  <FaCheckCircle className="fas fa-2x me-2 text-primary mb-1" />
                  <h6 className="mb-0">Start Tracking your Website</h6>
                </li>
              </ul>
              <Image
                width={493}
                height={662}
                src="/about/core-team.jpg"
                alt="feature image"
                className="img-fluid rounded-custom"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureImgContentTwo;
