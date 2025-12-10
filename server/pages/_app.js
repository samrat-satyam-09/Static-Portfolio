import "@/styles/globals.css";
import ParentComponent from "@/components/ParentComponent";
import { useEffect, useState } from "react";
import { ToastContainer, Slide } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useRouter } from "next/router";
import Dataloading from "@/components/Dataloading";
import { SessionProvider } from "next-auth/react";
import ProtectedRoute from "@/components/ProtectedRoute";
import { ThemeProvider } from "@/context/ThemeContext";
import { Analytics } from "@vercel/analytics/next";

const protectedRoutes = [
  "/admin",
  "/admin/blogs",
  "/admin/blogs/addblog",
  "/admin/blogs/draftblog",

  "/admin/projects",
  "/admin/projects/addproject",
  "/admin/projects/draftprojects",

  "/admin/shops",
  "/admin/shops/addproduct",
  "/admin/shops/draftshop",

  "/admin/gallery",
  "/admin/gallery/addphoto",

  "/admin/contacts",
  "/admin/settings",
];

export default function App({ Component, pageProps: { session, ...pageProps } }) {
  const [asideOpen, setAsideOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const handleStart = () => setLoading(true);
    const handleComplete = () => setLoading(false);

    if (router.isReady) setLoading(false);

    router.events.on("routeChangeStart", handleStart);
    router.events.on("routeChangeComplete", handleComplete);
    router.events.on("routeChangeError", handleComplete);

    return () => {
      router.events.off("routeChangeStart", handleStart);
      router.events.off("routeChangeComplete", handleComplete);
      router.events.off("routeChangeError", handleComplete);
    };
  }, [router.isReady]);

  const AsideClickOpen = () => setAsideOpen(!asideOpen);
  const isProtected = protectedRoutes.includes(router.pathname);

  return (
    <SessionProvider session={session}>
      <ThemeProvider>
        {loading ? (
          <div className="flex flex-col flex-center wh_100">
            <Dataloading />
          </div>
        ) : (
          <>
            <ParentComponent appOpen={asideOpen} appAsideOpen={AsideClickOpen} />
            <main>
              <div className={asideOpen ? "container" : "container active"}>
                {isProtected ? (
                  <ProtectedRoute>
                    <Component {...pageProps} />
                  </ProtectedRoute>
                ) : (
                  <Component {...pageProps} />
                )}

                <ToastContainer
                  position="top-right"
                  autoClose={5000}
                  hideProgressBar
                  newestOnTop={false}
                  closeOnClick={false}
                  rtl={false}
                  pauseOnFocusLoss
                  draggable
                  pauseOnHover
                  theme="colored"
                  transition={Slide}
                />
              </div>
            </main>
            <Analytics />
          </>
        )}
      </ThemeProvider>
    </SessionProvider>
  );
}
