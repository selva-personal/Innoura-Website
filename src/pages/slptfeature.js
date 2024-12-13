import React from "react";

export default function SlptFeature() {
  return (
    <section>
      <div
        className="ptb-60"
        style={{
          background: "url('/payment-step.jpg')no-repeat center center / cover",
          marginBottom: "150px",
        }}
      >
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-6">
              <div className="text-center mb-5">
                <h2 className="text-white mb-3" style={{ fontSize: "45px" }}>
                  SLPT Evolution Suite
                </h2>
                <p className="text-off-white">
                  Transition smoothly with Assurity&apos;s expert guidance,
                  effortlessly deploying <br></br>{" "}
                  <span className="" style={{ color: "#2465ff" }}>
                    {" "}
                    Shift Left Perf Testing (SLPT){" "}
                  </span>{" "}
                  for seamless performance testing, upgrading prowess, and
                  ensuring uninterrupted operations
                </p>
              </div>
            </div>
          </div>
          <div className="row mb--150">
            <div className="col-lg-4 col-md-6 col-sm-12">
              <div className="single-payment-step p-4 mb-4 mb-lg-0">
                <img
                  src="/slpt/implement.png"
                  alt="implement"
                  style={{ width: "14%" }}
                />
                <h6 className="mt-3">Implement</h6>
                <p className="mb-0">
                  Eliminate licensing and infrastructure setup hassles with SLPT
                  adoption
                </p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
              <div className="single-payment-step p-4 mb-4 mb-lg-0">
                <img
                  src="/slpt/update.png"
                  alt="icon"
                  style={{ width: "14%" }}
                />
                <h6 className="mt-3">Upgrade</h6>
                <p className="mb-0">
                  Stay current with evolving performance testing methodologies
                  and technologies
                </p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
              <div className="single-payment-step p-4 mb-4 mb-lg-0">
                <img
                  src="/slpt/migrate.png"
                  alt="icon"
                  style={{ width: "14%" }}
                />
                <h6 className="mt-3">Migrate</h6>
                <p className="mb-0">
                  Minimize downtime during migration with expert guidance from
                  Assurity
                </p>
              </div>
            </div>
            {/* <div className="col-lg-3 col-md-6 col-sm-12">
                        <div className="single-payment-step p-4 mb-4 mb-lg-0">
                            <img src="/pi-4.png" alt="icon" />
                            <h6 className="mt-3">Enjoy your Service</h6>
                            <p className="mb-0">We inform you when the money has been sent and can also ...</p>
                        </div>
                    </div> */}
          </div>
        </div>
      </div>
      {/* <section className="promo-section  " style={{marginTop:"60px", marginBottom:"60px"}}>
        <div className="container">
          <div className="row justify-content-center">
            <div className=" col-lg-12 ">
            
              <h1 style={{textAlign:"center"}}>Scalable Performance Validation</h1>
              <p style={{textAlign:"center"}}>Our Performance Testing Services, available on-demand and pay-as-you-go, adapt to your environment swiftly and are hosted indefinitely on the Assurity Cloud Platform. Run scalable tests across various apps for comprehensive validation.</p>
            </div>
          </div>
        
        </div>
      </section> */}
    </section>
  );
}
