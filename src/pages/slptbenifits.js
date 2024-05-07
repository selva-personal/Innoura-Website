import React from "react";
import SectionTitle from "../components/common/SectionTitle";

const WorkProcessTwo = ({ hasBg }) => {
  return (
  
      <section className={`promo-section  ${hasBg ? "bg-light" : ""}`} style={{marginTop:"60px"}}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-10 col-lg-6">
              <SectionTitle
                title="Everything We Do it With Love"
                description=" Progressively deploy market positioning catalysts for change
                  and technically sound authoritatively e-enable
                  resource-leveling infrastructures."
                centerAlign
              />
            </div>
          </div>
        
        </div>
      </section>
 
  );
};

export default WorkProcessTwo ;


