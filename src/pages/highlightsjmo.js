
import React from 'react';


const HighlightsJmo = () => {
  return (
    
    <section className="mk-about-section bg-white pt-60 pb-20">
      
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-6 col-lg-7 col-md-8">
            <div className="mk-title text-center">
              <span className="fw-bold mk-subtitle">Why Choose Us</span>
              <h2 className="mt-3 mb-0 mk-heading">
                Make Business Decisions that help you Grow
              </h2>
            </div>
          </div>
        </div>
        <div className="mt-5 position-relative mk-sf-bottom">
          <div className="row justify-content-center g-4">
            <div className="col-xl-4 col-lg-6">
              <div className="mk-sf-item bg-white">
                <span className="icon-wrapper d-inline-flex align-items-center justify-content-center rounded">
                  <img src="/icons/mk-1.svg" alt="icon" className="img-fluid" />
                </span>
                <h4 className="mk-heading mb-3 mt-4">Secure Integration</h4>
                <p className="mb-0">
                  Quickly fabricate customer directed synergy for client-centric
                  users. Globally repurpose granular users without highly
                  efficient solutions.{' '}
                </p>
              </div>
            </div>
            <div className="col-xl-4 col-lg-6">
              <div className="mk-sf-item bg-white">
                <span className="icon-wrapper d-inline-flex align-items-center justify-content-center rounded warning-bg">
                  <img src="/icons/mk-2.svg" alt="icon" className="img-fluid" />
                </span>
                <h4 className="mk-heading mb-3 mt-4">Data Security</h4>
                <p className="mb-0">
                  Quickly fabricate customer directed synergy for client-centric
                  users. Globally repurpose granular users without highly
                  efficient solutions.{' '}
                </p>
              </div>
            </div>
            <div className="col-xl-4 col-lg-6">
              <div className="mk-sf-item bg-white">
                <span className="icon-wrapper d-inline-flex align-items-center justify-content-center rounded mk-primary">
                  <img src="/icons/mk-3.svg" alt="icon" className="img-fluid" />
                </span>
                <h4 className="mk-heading mb-3 mt-4">No Extra Cost</h4>
                <p className="mb-0">
                  Quickly fabricate customer directed synergy for client-centric
                  users. Globally repurpose granular users without highly
                  efficient solutions.{' '}
                </p>
              </div>
            </div>
          </div>
          <img
            src="/shape/mk-wave.png"
            alt="wave"
            className="position-absolute mk-wave"
          />
        </div>
      </div>


      <section className="feature-section" style={{marginBottom:"100px", marginTop:"100px"}}>
    <div className="container-fluid">
    {/* <SectionTitle
                classNam="text-center"
                title="With all the Features You Need"
                description="Credibly grow premier ideas rather than bricks-and-clicks strategic theme areas distributed for stand-alone web-readiness."
              /> */}
      <div className="feature-container mx-xl-5 position-relative   rounded-custom" style={{backgroundColor:"#dbdeff", paddingTop:"20px", paddingBottom:"20px"}}>
        <img
          src="/jmo/jmo-bacground.jpg"
          alt="feature-bg"
          className="feature-bg-mockup position-absolute w-100 h-100 left-0 right-0 top-0 bottom-0 rounded-custom"
        />
       <div className="container">
      <div className="row justify-content-center">
        <div className="col-md-10 col-lg-6">
          <div className="section-heading text-center">
            <h4 className="h5 text-primary">Process</h4>
            <h2>Implement Java GC Logs</h2>
            <p>
            Initiate GC logging effortlessly to analyze JVM memory behavior and optimize garbage collection for improved application performance 
{' '}
            </p>
          </div>
        </div>
      </div>
      <div className="row d-flex align-items-center">
        <div className="col-md-6 col-lg-3">
          <div className="process-card text-center px-4 py-lg-5 py-4 rounded-custom shadow-hover mb-2 mb-lg-0">
            <div className="process-icon border border-light bg-custom-light rounded-custom p-3">
              <span className="h2 mb-0  fw-bold text-light">1</span>
            </div>
            <h3 className="h5">Activate GC Logging</h3>
            <p className="mb-0" >
            Activate GC logging by specifying the appropriate Java memory arguments:
For Java versions up to 8: -XX:+PrintGCDetails -Xloggc:&lt;GC-log-file-path&gt;
For Java 9 and later: -Xlog:gc*:file=&lt;gc-log-file-path&gt;
            </p>
          </div>
        </div>
        <div className="dots-line first" style={{marginLeft:"-24px"}}></div>
        <div className="col-md-6 col-lg-3">
          <div className="process-card text-center px-4 py-lg-5 py-3 rounded-custom shadow-hover mb-2 mb-lg-0">
            <div className="process-icon border border-light bg-custom-light rounded-custom p-3">
              <span className="h2 mb-0 text-light fw-bold">2</span>
            </div>
            <h3 className="h5">Transfer GC Logs to GCeasy</h3>
            <p className="" style={{marginBottom:"67px"}}>
            Transfer the generated GC logs to GCeasy and instantly access top-tier GC reports.
            </p>
          </div>
        </div>
        <div className="dots-line first "></div>
        <div className="col-md-6 col-lg-3">
          <div className="process-card text-center px-4 py-lg-5 py-4 rounded-custom shadow-hover mb-2 mb-lg-0 mb-md-0">
            <div className="process-icon border border-light bg-custom-light rounded-custom p-3">
              <span className="h2 mb-0 text-light fw-bold">3</span>
            </div>
            <h3 className="h5">Employ JMO</h3>
            <p className="" style={{marginBottom:"67px"}}>
            For proactive analysis of numerous JVMs&apos; GC logs, utilize our JMO tool. 
            </p>
          </div>
        </div>
        
      </div>
    </div>
      </div>
    </div>
  </section>



   
   
    </section>
  
  );
};

export default HighlightsJmo;
