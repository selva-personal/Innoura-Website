import React from "react";

const OurOffice = () => {
  return (
    <section className="office-address-section">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-12">
            <div className="section-heading text-center">
              <h5 className="h5 text-primary">Our Office</h5>
              <h2 style={{ fontSize: "45px" }}>Located Around the World</h2>
              <p>
                Dynamically technically sound technologies with parallel task
                convergence quality vectors through excellent relationships.{" "}
              </p>
            </div>
          </div>
        </div>
        <div
          className="row"
          style={{ display: "flex", justifyContent: "center" }}
        >
          <div className="col-lg-3 col-md-6 mt-4 mt-lg-0 mt-xl-0">
            <div
              className="rounded-custom border d-block office-address overflow-hidden z-2"
              style={{
                background:
                  "url('location-image/office-img-1.jpg')no-repeat center center / cover",
              }}
            >
              <div className="office-content text-center p-4">
                <span className="office-overlay"></span>
                <div className="office-info">
                  <h5>Singapore</h5>
                  <address>
                    <span>10 Anson Road,</span> <br />
                    <span>#16-04 International Plaza,</span> <br />
                    <span>Singapore - 079903</span>
                  </address>
                </div>
              </div>
            </div>
          </div>
          {/* <div className="col-lg-3 col-md-6 mt-4 mt-lg-0 mt-xl-0">
            <div
              className="rounded-custom border d-block office-address overflow-hidden z-2"
              style={{
                background:
                  "url('/office-img-2.jpg')no-repeat center center / cover",
              }}
            >
              <div className="office-content text-center p-4">
                <span className="office-overlay"></span>
                <div className="office-info">
                  <h5>Los Angeles</h5>
                  <address>
                    794 Mcallister <br /> St. Oak Harbor, <br />
                    Washington(WA), 98277
                  </address>
                </div>
              </div>
            </div>
          </div> */}
          <div className="col-lg-3 col-md-6 mt-4 mt-lg-0 mt-xl-0">
            <div
              className="rounded-custom border d-block office-address overflow-hidden z-2"
              style={{
                background:
                  "url('location-image/tekTowerIndia.jpg')no-repeat center center / cover",
              }}
            >
              <div className="office-content text-center p-4">
                <span className="office-overlay"></span>
                <div className="office-info">
                  <h5>India</h5>
                  <address>
                    <span>No 11, Ground Floor,</span>
                    <br /> <span>Tek Tower,</span> OMR <br />
                    Thoraipakkam, Chennai, <br />
                    TN - 600097
                  </address>
                </div>
              </div>
            </div>
          </div>
          {/* <div className="col-lg-3 col-md-6 mt-4 mt-lg-0 mt-xl-0">
            <div
              className="rounded-custom border d-block office-address overflow-hidden z-2"
              style={{
                background:
                  "url('/office-img-5.jpg')no-repeat center center / cover",
              }}
            >
              <div className="office-content text-center p-4">
                <span className="office-overlay"></span>
                <div className="office-info">
                  <h5>Barlin City</h5>
                  <address>
                    Brandenburgische Straße <br /> DE. Berlin Kreuzberg, <br />
                    Berlin(CA), 10997
                  </address>
                </div>
              </div>
            </div>
          </div> */}
        </div>
      </div>
      <div className="pb-120"></div>
    </section>
  );
};

export default OurOffice;
