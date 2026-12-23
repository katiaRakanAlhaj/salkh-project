import { useContext, useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import NavMenu from "../components/NavMenu";
import Footer from "../components/Footer";
import ScrollProgressCircle from "../components/ScrollProgressCircle";
import ScrollToTop from "../components/ScrollToTop";
import TemporaryDrawer from "../components/MobileDrawer";
import i18next from "i18next";
import { MyContext } from "../components/store";
import WhatsAppButton from "../components/WhatsAppButton";
import PageLoader from "../components/loader/PageLoader";

function Wrapper() {
  const location = useLocation();
  const [isAtTop, setIsAtTop] = useState(true);

  const { language } = useContext(MyContext);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsAtTop(scrollPosition === 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const isArabic = i18next.language === "ar";
  return (
    <>
      <ScrollToTop />
      <ScrollProgressCircle isTop={isAtTop} />
      <WhatsAppButton />
      <div className="md:grid md:grid-cols-10" dir={isArabic ? "rtl" : "ltr"}>
        <div className="col-span-2 md:block hidden">
          <NavMenu />
        </div>
        <div className="md:hidden">
          <TemporaryDrawer />
        </div>
        <div className="col-span-8">
          {/* The key restarts the loader on every page change */}
          <PageLoader key={location.pathname} />
          <Outlet />
          {/* Pass loading state to Footer */}
          {!language && <Footer />}
        </div>
      </div>
    </>
  );
}

export default Wrapper;
