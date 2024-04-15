import React from "react";
import Head from "next/head";
import Navbar from "./Header/Navbar";
import Footer from "./Footer/Footer";

const Layout = ({ children, title, desc, hasClass, classOpt }) => {
  return (
    <div
      className={`main-wrapper ${
        hasClass ? "overflow-hidden" : ""
      } ${classOpt}`}
    >
      <Head>
        <title>
          {title
            ? `Innoura Technologies| ${title}`
            : "Innoura Technologies"}
          
        </title>
        {desc && <meta name="description" content={desc} />}
        <link rel="icon" href="/logo/favicon.png" />
      </Head>
<Navbar  classOption="navbar-light"/>
      {children}
      <Footer/>
    </div>
  );
};

export default Layout;
