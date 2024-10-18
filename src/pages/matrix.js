import React, { useEffect, useRef, useState } from "react";
// import SectionTitle from "../components/common/SectionTitle";

const Matrix = ({ hasBg }) => {

    const [count, setCount] = useState(0);
    const [count1, setCount1] = useState(0);
    const [count2, setCount2] = useState(0);
    const [count3, setCount3] = useState(0);

    const targetCount = 150;
    const targetCount1 = 100;
    const targetCount2 = 90;
    const targetCount3 = 70;

    const increment = Math.ceil(targetCount / 100); // Adjust the increment value as needed
    const increment1 = Math.ceil(targetCount1 / 100);
    const increment2 = Math.ceil(targetCount2 / 100);
    const increment3 = Math.ceil(targetCount3 / 100);

    const counterRef = useRef(null);

    useEffect(() => {
        const options = {
            root: null,
            rootMargin: "0px",
            threshold: 0.5, 
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    startCountAnimation();
                    observer.unobserve(entry.target);
                }
            });
        }, options);
     

        if (counterRef.current) {
            observer.observe(counterRef.current);
        }

        return () => {
            if (counterRef.current) {
                observer.unobserve(counterRef.current);
            }
        };
        
        
    }, []);
    

    const startCountAnimation = () => {
        const interval = setInterval(() => {
            if (count < targetCount) {
                setCount((prevCount) => {
                    const nextCount = prevCount + increment;
                    return nextCount > targetCount ? targetCount : nextCount;
                });
            } else {
                clearInterval(interval);
            }
        }, 20); 
        const interval1 = setInterval(() => {
            if (count1 < targetCount1) {
                setCount1((prevCount) => {
                    const nextCount = prevCount + increment1;
                    return nextCount > targetCount1 ? targetCount1 : nextCount;
                });
            } else {
                clearInterval(interval1);
            }
        }, 20); 
        const interval2 = setInterval(() => {
            if (count2 < targetCount2) {
                setCount2((prevCount) => {
                    const nextCount = prevCount + increment2;
                    return nextCount > targetCount2 ? targetCount2 : nextCount;
                });
            } else {
                clearInterval(interval2);
            }
        }, 20); 
        const interval3 = setInterval(() => {
            if (count3 < targetCount3) {
                setCount3((prevCount) => {
                    const nextCount = prevCount + increment3;
                    return nextCount > targetCount3 ? targetCount3 : nextCount;
                });
            } else {
                clearInterval(interval3);
            }
        }, 20); 
    };
    
  return (
  <></>
      // <section className={`promo-section ${hasBg ? "bg-light" : ""}`}>
      //   <div className="container" style={{marginBottom:"30px"}}>
      //     <div className="row justify-content-center">
      //       {/* <div className="col-md-10 col-lg-6">
      //         <SectionTitle
      //           title="Everything We Do it With Love"
      //           description=" Progressively deploy market positioning catalysts for change
      //             and technically sound authoritatively e-enable
      //             resource-leveling infrastructures."
      //           centerAlign
      //         />
      //       </div> */}
      //     </div>
      //     <div className="row" ref={counterRef}>
      //       <div className="col-md-3 " ref={counterRef} >
      //         <div className="promo-card-wrap promo-border-hover border border-2 bg-white rounded-custom p-5 mb-4 mb-lg-0 mb-md-4">
      //           <div className="promo-card-info">
      //             <h3 className="display-5 fw-medium mb-4" style={{color:"#69AA9D"}}>{count}+</h3>
      //             <h2 className="h5">Completed Projects</h2>
      //             <p className="mb-0">
      //               Rapidiously embrace distinctive best practices after B2B
      //               syndicate.{" "}
      //             </p>
      //           </div>
      //         </div>
      //       </div>
      //       <div className="col-md-3 " ref={counterRef}>
      //         <div className="promo-card-wrap promo-border-hover border border-2 bg-white rounded-custom p-5 mb-4 mb-lg-0 mb-md-4">
      //           <div className="promo-card-info">
      //             <h3 className="display-5 fw-medium mb-4" style={{color:"#E96A3E"}}>{count1}k</h3>
      //             <h2 className="h5">Happy Client</h2>
      //             <p className="mb-0">
      //               Energistically impact synergistic convergence for
      //               leadership.
      //             </p>
      //           </div>
      //         </div>
      //       </div>
      //       <div className="col-md-3 " ref={counterRef}>
      //         <div className="promo-card-wrap promo-border-hover border border-2 bg-white rounded-custom p-5 mb-4 mb-lg-0 mb-md-0">
      //           <div className="promo-card-info">
      //             <h3 className="display-5 fw-medium mb-4" style={{color:"#0B91F4"}}>{count2}%</h3>
      //             <h2 className="h5">24/7 Support</h2>
      //             <p className="mb-0">
      //               Synergistically revolutionize leadership whereas platform.{" "}
      //             </p>
      //           </div>
      //         </div>
      //       </div>
      //       <div className="col-md-3 " ref={counterRef}>
      //         <div className="promo-card-wrap promo-border-hover border border-2 bg-white rounded-custom p-5 mb-4 mb-lg-0 mb-md-0">
      //           <div className="promo-card-info">
      //             <h3 className="display-5 fw-medium mb-4" style={{color:"#782CEC"}}>{count3}%</h3>
      //             <h2 className="h5">24/7 Support</h2>
      //             <p className="mb-0">
      //               Synergistically revolutionize leadership whereas platform.{" "}
      //             </p>
      //           </div>
      //         </div>
      //       </div>
           
      //     </div>
      //   </div>
      // </section>
 
  );
};

export default Matrix;
