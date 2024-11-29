// import '@assets/css/bootstrap.min.css';
import "@assets/scss/main.scss";
import "@assets/fonts/fontawesome-all.min.css";

// Import Swiper style
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import Script from "next/script";

//Modal Video
import "react-modal-video/scss/modal-video.scss";
import Head from "next/head";
import { Fragment } from "react";

function MyApp({ Component, pageProps }) {
  return (
    <Fragment>
      <Script
        src="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/js/bootstrap.bundle.min.js"
        integrity="sha384-MrcW6ZMFYlzcLA8Nl+NtUVF0sA7MsXsP1UyJoMp4YLEuNSfAP+JcXn/tWtIaxVXM"
        crossOrigin="anonymous"
      ></Script>

      <Head>
        <meta
          name="viewport"
          content="minimum-scale=1, initial-scale=1, width=device-width, shrink-to-fit=no, viewport-fit=cover"
        />
        <meta
          name="description"
          content="Eliminate performance bottlenecks with our comprehensive engineering and testing services. Our experts ensure your system operates efficiently and securely."
        />
        <meta
          name="google-site-verification"
          content="8nVVERN0ffWSXXj-869qhVW1XSFn__jVmIp2cAJKL2Y"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Innoura Technologies",
              url: "https://innoura.com/",
              potentialAction: {
                "@type": "SearchAction",
                target: "https://innoura.com/search/{search_term_string}",
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
        <meta name="robots" content="noindex" />
      </Head>
      <Component {...pageProps} />
    </Fragment>
  );
}

export default MyApp;
