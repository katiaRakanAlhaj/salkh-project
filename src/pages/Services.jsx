import PagesBanner from "../components/PagesBanner";
import { SingleService } from "../components/home/ServicesInHome";
import ScrollToTop from "../components/ScrollToTop";
import i18next from "i18next";
import useFetchData from "../hooks/useFetchData";
import { useContext } from "react";
import { MyContext } from "../components/store";
import useBodyScroll from "../hooks/useBodyScoll";
import Meta from "./meta/meta";
import Loaders from "../components/loader/loaders";
import ErrorMessageNetwork from "../components/ErrorMessageNetwork/ErrorMessageNetwork";
function Services() {
  const isArabic = i18next.language === "ar";
  const {
    data: servicesData,
    isLoading: servicesLoading,
    error: servicesError,
  } = useFetchData("services");
  const { language } = useContext(MyContext);
  useBodyScroll(servicesLoading);
  if (language|| servicesLoading) {
    return (
     <Loaders/>
    );
  }
  if (servicesError) {
    return <ErrorMessageNetwork/>;
  }
  return (
    <>
   <Meta title={isArabic ? "خدماتنا" : "Our services"} />
      <ScrollToTop />
      <PagesBanner />
      <div className="px-4 md:px-[5rem]">
        <h1
          className={`uppercase md:text-[2.7rem] text-[2rem] ${
            isArabic ? "" : "tracking-[0.5rem]"
          }`}
        >
          {isArabic ? (
            <>
              خدمات<span className="text-[var(--color-secondary)]">نا</span>
            </>
          ) : (
            <>
              Our <span className="text-[var(--color-secondary)]">Services</span>
            </>
          )}
        </h1>
        <div className="grid mt-4 md:mt-0 gap-4 md:gap-y-0 md:gap-x-16 sm:grid-cols-2 md:grid-cols-3">
          {servicesData.map((serviceData) => (
            <SingleService
              key={serviceData.id}
              icon={serviceData.icon} // You can modify this to use different icons if needed
              title={serviceData.title}
              desc={serviceData.description}
              id={serviceData.id}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default Services;
