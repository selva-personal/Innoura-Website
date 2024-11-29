import React from "react";
import Head from "next/head";
import Layout from "@layout/Layout";

import BlogFeature from "@components/blogs/BlogFeature";
import PageHeader from "@components/common/PageHeader";

const Blogs = () => {
  return (
    <>
      <Head>
        <link rel="canonical" href="https://innoura.javagcai.com/blogs" />
      </Head>
      <Layout
        title="Explore Insights and Trends on Our Blog Page"
        desc="Dive into our blog for the latest insights, trends, and tips across various topics. Stay informed and engaged with our expert content and discussions."
      >
        <PageHeader
          title="Our Latest News and Blogs"
          desc="Completely integrate equity invested partnerships without revolutionary systems. Monotonectally network pandemic e-services via bricks-and-clicks information."
          // blogtags
        />
        <BlogFeature />
      </Layout>
    </>
  );
};

export default Blogs;
