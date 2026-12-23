import { Fade } from "react-awesome-reveal";
import ScrollToTop from "../components/ScrollToTop";
import i18next from "i18next";
import { useContext } from "react";
import PagesBanner from "../components/PagesBanner";
import useFetchData from "../hooks/useFetchData";
import { MyContext } from "../components/store";
import useBodyScroll from "../hooks/useBodyScoll";
import "react-toastify/dist/ReactToastify.css";
import LeftSection from "../components/contact.jsx/left-section-contact";
import RightSection from "../components/contact.jsx/right-section-contact";
import MiddleSection from "../components/contact.jsx/middle-section-contact";
import BottomSection from "../components/contact.jsx/bottom-section-contact";
import Meta from "../pages/meta/meta";
import Loaders from "../components/loader/loaders";
import ErrorMessageNetwork from "../components/ErrorMessageNetwork/ErrorMessageNetwork";
function Contact() {
  const isArabic = i18next.language === "ar";
  const {
    data: contactInfoData,
    isLoading: contactLoading,
    error: contactError,
  } = useFetchData("contact_info");
  const { language } = useContext(MyContext);
  useBodyScroll(contactLoading);
  if (language || contactLoading) {
    return (
     <Loaders/>
    );
  }
  if (contactError) {
    return <ErrorMessageNetwork/>;
  }

  return (
    <>
      <Meta title={isArabic ? "تواصل معنا" : "Contact us"} />
      <ScrollToTop />
      <PagesBanner />
      <h1
        className={`uppercase px-4 md:px-[5rem] md:text-[2.7rem] text-[2rem] ${
          isArabic ? "" : "tracking-[0.5rem]"
        }`}
      >
        {isArabic ? (
          <>
            تواصل <span className="text-[var(--color-secondary)]">معنا</span>
          </>
        ) : (
          <>
            contact <span className="text-[var(--color-secondary)]">us</span>
          </>
        )}
      </h1>
      <div className="mt-4 md:mt-10 px-4 md:px-[5rem]">
        <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-16">
          <Fade triggerOnce direction="up" fraction={0} duration={700}>
            <div>
              <LeftSection contactInfoData={contactInfoData} />
              <MiddleSection contactInfoData={contactInfoData} />
            </div>
          </Fade>
          <Fade triggerOnce direction="up" fraction={0} duration={700} delay={150}>
            <RightSection />
          </Fade>
        </div>
        <BottomSection contactInfoData={contactInfoData} />
      </div>
    </>
  );
}

export default Contact;
