import React from "react";
import SectionTitle from "../components/common/SectionTitle";

const WorkProcessTwo = ({ hasBg }) => {
  return (
  
      <section className={`promo-section  ${hasBg ? "bg-light" : ""}`} style={{marginTop:"60px"}}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-10 col-lg-6">
              <SectionTitle
                title="Scalable Performance Validation"
                description="Our Performance Testing Services, available on-demand and pay-as-you-go, adapt to your environment swiftly and are hosted indefinitely on the Assurity Cloud Platform. Run scalable tests across various apps for comprehensive validation."
                centerAlign
              />
            </div>
          </div>
        
        </div>
      </section>
 
  );
};

export default WorkProcessTwo ;


