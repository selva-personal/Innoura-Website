import React from "react";
import Layout from "@layout/Layout";


import ProfileBenifits from "@pages/profilebenifits";
import ProfileFeatures from "@pages/profilefeatures";
import ProfileDescription from "@pages/profiledescription";
import PageHeader from "@components/common/PageHeader";

const ContinuousProfiling = () => {
  return (
    <Layout>
   
      <PageHeader
        title="Our Latest News and Blogs"
        desc="Completely integrate equity invested partnerships without revolutionary systems. Monotonectally network pandemic e-services via bricks-and-clicks information."
        // blogtags
      />
      <ProfileDescription/>
   <ProfileBenifits/>
 
     <ProfileFeatures/>
   
    
    </Layout>
  );
};

export default ContinuousProfiling;
