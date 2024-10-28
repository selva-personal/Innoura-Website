import React from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import Navbar from "./Header/Navbar";
import Footer from "./Footer/Footer";

const Layout = ({ children, title, desc, hasClass, classOpt }) => {
  const router = useRouter();
  const isHomePage = router.pathname === "/";

  const pageTitle = isHomePage
    ? "Innoura Technologies | Boost Your System's Performance with Expert Testing Solutions."
    : `Innoura Technologies | ${title}`;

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
