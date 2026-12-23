import i18next from "i18next";
import { useTranslation } from "react-i18next";
import useFetchData from "../../hooks/useFetchData";
import TestiSwpier from "./testiSwiper";

function UpperFooter() {
  const { t } = useTranslation();
  const isArabic = i18next.language === "ar";
  const { data: testimonialData } = useFetchData("testimonies");
  // The background is only needed when there are testimonials to show.
  const { data: testimoniesImage } = useFetchData(
    testimonialData?.length > 0 ? "testimonies-background-image" : null
  );
  // If testimonial data is empty or null, don't render the component
  if (!testimonialData || testimonialData.length === 0) {
    return null;
  }
  const backgroundImageUrl = testimoniesImage?.[0]?.testimonies_background_image;
  return (
    <div
      style={{
        backgroundImage: `url(${backgroundImageUrl})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}
      className="bg-fixed md:h-[27rem] h-screen mt-10 md:mt-24 relative"
    >
      <div className="size-full bg-black/30"></div>
      <div
        className={`flex uppercase text-white justify-center ${
          isArabic ? "md:right-16" : "md:left-16"
        } left-1/2 md:translate-x-0 -translate-x-1/2 md:top-1/2 md:-translate-y-1/2 top-16 text-[2rem] font-light absolute ${
          isArabic ? "" : "tracking-[0.4rem]"
        }`}
      >
        {t("testimonials")}
      </div>

      <div
        className={`absolute md:w-[29rem] w-[24rem] z-30 bg-white py-14 px-8 ${
          isArabic ? "md:left-16" : "md:right-16"
        } md:translate-x-0 right-1/2 translate-x-1/2 bottom-[15%] md:-bottom-20`}
      >
        <h1
          className={`text-[1.2rem] uppercase font-light ${
            isArabic ? "" : "tracking-[0.4rem]"
          }`}
        >
          {t("WHAT CLIENTS SAY?")}
        </h1>
        <hr className="mt-2 w-[100%]" />

        <TestiSwpier />
      </div>
    </div>
  );
}

export default UpperFooter;