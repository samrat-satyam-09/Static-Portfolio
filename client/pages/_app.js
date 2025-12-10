import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Preloader from "@/components/Preloader";
import { ThemeProvider } from "@/context/ThemeContext";
import "@/styles/globals.css";
import Aos from "aos";
import 'aos/dist/aos.css'
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import NextNProgress from 'nextjs-progressbar';
import { Analytics } from "@vercel/analytics/next";


export default function App({ Component, pageProps }) {

  const router = useRouter();

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleComplate = () => {
      setIsLoading(false);
    }

    // simulate a loading delay
    setTimeout(handleComplate, 500);

    return () => {
      clearTimeout(handleComplate);
    }
  }, []);

  useEffect(() => {
    Aos.init({
      disable: false,
      startEvent: "DOMContentLoaded",
      initClassName: "aos-init",
      animatedClassName: "aos-animate",
      useClassNames: false,
      disableMutationObserver: false,
      debounceDelay: 50,
      throttleDelay: 99,

      // Animation settings
      offset: 100,
      delay: 0,
      duration: 900,
      easing: "ease",
      once: false,
      mirror: false,
      anchorPlacement: "top-bottom",
    });
  }, []);


  // Hide Header/Footer only on 404 page
  const hideLayout = router.pathname === "/404";

  return <>
    <Preloader isLoading={isLoading} />
    <ThemeProvider>
      {!hideLayout && <Header />}
      <NextNProgress
        color="linear-gradient(to right, #2D0548, #7f43daff)"
        startPosition={0.3}
        stopDelayMs={200}
        height={2}
        showOnShallow={true}
      />
      {!isLoading && (
        <main id="site-wrapper">
          <Component {...pageProps} />
        </main>
      )}
      {!hideLayout && <Footer />}
    </ThemeProvider>
    <Analytics />
  </>
}

