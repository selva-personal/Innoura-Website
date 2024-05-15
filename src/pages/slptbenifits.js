import React from "react";
// import SectionTitle from "../components/common/SectionTitle";

const WorkProcessTwo = ({ hasBg }) => {
  return (
  
      <section className={`promo-section  ${hasBg ? "bg-light" : ""}`} style={{marginTop:"60px", marginBottom:"60px"}}>
        <div className="container">
          <div className="row justify-content-center">
            <div className=" col-lg-12 ">
            
              <h1 style={{textAlign:"center"}}>Scalable <span className="" style={{color:"#2465ff"}}>Performance</span> Validation</h1>
              <p style={{textAlign:"center"}}>Our Performance Testing Services, available on-demand and pay-as-you-go, adapt to your environment swiftly and are hosted indefinitely on the Assurity Cloud Platform. Run scalable tests across various apps for comprehensive validation
                centerAlign</p>
            </div>
          </div>
        
        </div>
      </section>
 
  );
};

export default WorkProcessTwo ;


