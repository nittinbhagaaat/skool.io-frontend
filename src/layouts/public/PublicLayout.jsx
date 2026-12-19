import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import LocomotiveScroll from "locomotive-scroll";
import Footer from "@/components/public/navigation/footer/Footer";
import Header from "@/components/public/navigation/header/Header";

const PublicLayout = () => {
  const { pathname } = useLocation();
  const scrollRef = useRef(null);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined"
    ) {
      return undefined;
    }

    let instance = null;
    try {
      instance = new LocomotiveScroll({
        lenisOptions: {
          lerp: 0.085,
          duration: 1.1,
          smoothWheel: true,
        },
        triggerRootMargin: "-6% 0px -6% 0px",
      });
      scrollRef.current = instance;
      instance.scrollTo(0, { immediate: true });
    } catch {
      // Fallback safely in constrained test environments
    }

    return () => {
      if (instance && typeof instance.destroy === "function") {
        instance.destroy();
      }
      scrollRef.current = null;
    };
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-white overflow-x-clip">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default PublicLayout;
