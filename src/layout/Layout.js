import React from "react";
import Head from "next/head";
import Navbar from "./Header/Navbar";
import Footer from "./Footer/Footer";

const Layout = ({ children, title, desc, hasClass, classOpt }) => {
  const pageTitle = title
    ? `Innoura Technologies | ${title} - Boost Your System's Performance with Expert Testing Solutions.`
    : "Innoura Technologies | Boost Your System's Performance with Expert Testing Solutions.";
  
  const pageDesc = desc || "Eliminate performance bottlenecks with our comprehensive engineering and testing services. Our experts ensure your system operates efficiently and securely.";

  return (
    <div
      className={`main-wrapper ${
        hasClass ? "overflow-hidden" : ""
      } ${classOpt}`}
    >
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Navbar classOption="navbar-light" />
      {children}
      <Footer />
    </div>
  );
};

export default Layout;
