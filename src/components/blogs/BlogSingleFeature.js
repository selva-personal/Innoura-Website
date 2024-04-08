import React from "react";
import Image from "next/image";

import ProfileCard from "./ProfileCard";

const BlogSingleFeature = (props) => {
  console.log("props", props);

  const { image, description1, title1,description2 } = props;
  return (
    <>
      <section className="blog-details ptb-120">
        <div className="container">
          <div className="row justify-content-between">
            <div className="col-lg-12 pe-5">
              <img src={image} alt="image" />
              <div className="blog-details-wrap">
                <p>{description1}</p>
                <div className="blog-details-info mt-5">
                  <h1 className="h1">{title1}</h1>

                  <div>
                    <p>{description2}</p>
                  </div>
                </div>
                {/* <Image
                  width={820}
                  height={351}
                  src="/tab-feature-img-4.png"
                  className="img-fluid mt-4 rounded-custom"
                  alt="apply"
                />
                <div className="job-details-info mt-5">
                  <h3 className="h5">
                    Focus on increasing customer retention first
                  </h3>
                  <p>
                    Appropriately fashion ubiquitous information without
                    future-proof growth strategies. Interactively morph
                    cutting-edge e-business before functional potentialities.
                    Compellingly syndicate empowered communities via multimedia
                    based schemas. Objectively productize granular materials
                    whereas quality solutions. Collaboratively reinvent
                    innovative paradigms and low-risk high-yield action items.
                  </p>
                  <ul className="content-list list-unstyled">
                    <li>
                      Interactively plagiarize covalent outside the box
                      thinking vis-a-vis.
                    </li>
                    <li>
                      Holisticly communicate integrated channels via backend
                      interfaces. Authoritatively.
                    </li>
                    <li>
                      Globally actualize effective processes through synergistic
                      ROI. Interactively.
                    </li>
                  </ul>
                </div>

                <div className="blog-details-info mt-5">
                  <h3 className="h5">Skill & Experience</h3>
                  <ul className="content-list list-unstyled">
                    <li>
                      You have at least 3 years’ experience working as a Product
                      Designer.
                    </li>
                    <li>
                      You have experience using Sketch and InVision or Framer X
                    </li>
                    <li>
                      You have some previous experience working in an agile
                      environment – Think two-week sprints.
                    </li>
                    <li>
                      You are familiar using Jira and Confluence in your
                      workflow
                    </li>
                  </ul>
                </div>

                <Image
                  width={820}
                  height={355}
                  src="/tab-feature-img-2.png"
                  className="img-fluid mt-5 rounded-custom"
                  alt="apply"
                /> */}
              </div>
            </div>
            {/* <div className="col-lg-4">
              <ProfileCard />
            </div> */}
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogSingleFeature;
