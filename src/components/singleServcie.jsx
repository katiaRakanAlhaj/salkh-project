import { useContext, useRef, useCallback } from "react";
import DOMPurify from "dompurify";
import { useParams } from "react-router-dom";
import useFetchData from "../hooks/useFetchData";
import i18next from "i18next";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { EffectFade, Autoplay } from "swiper/modules";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import { MyContext } from "./store";
import PagesBanner from "./PagesBanner";
import useBodyScroll from "../hooks/useBodyScoll";
import Loaders from "../components/loader/loaders";
import Meta from "../pages/meta/meta";
import { FaRegCircle } from "react-icons/fa6";
import ErrorMessageNetwork from "./ErrorMessageNetwork/ErrorMessageNetwork";
import ScrollToTop from "./ScrollToTop";

// Helper function to clean and format the description
const cleanDescription = (html) => {
  if (!html) return '';
  
  // First sanitize with DOMPurify
  let cleaned = DOMPurify.sanitize(html);
  
  // Replace HTML entities
  cleaned = cleaned.replace(/&middot;/g, '•');
  cleaned = cleaned.replace(/&nbsp;/g, ' ');
  
  // Remove extra spaces (more than 2 spaces becomes 1 space)
  cleaned = cleaned.replace(/\s{3,}/g, ' ');
  
  // Check if there are bullet points
  if (cleaned.includes('•')) {
    // Split by bullet points
    const parts = cleaned.split('•');
    const firstPart = parts[0].trim();
    
    if (parts.length > 1) {
      const listItems = parts.slice(1).map((item, index) => {
        const cleanItem = item.trim();
        if (cleanItem) {
          return `<li key={${index}} style="margin-inline-start: 1.5rem; margin-bottom: 0.75rem; list-style-type: disc; line-height: 1.6;">${cleanItem}</li>`;
        }
        return '';
      }).filter(item => item).join('');
      
      if (listItems) {
        return `<div style="margin-bottom: 0.5rem;">${firstPart}</div><ul style="margin-top: 1rem; margin-bottom: 1rem; padding-left: 0;">${listItems}</ul>`;
      }
    }
  }
  
  // If no bullet points, just return cleaned text with line breaks
  return cleaned.replace(/\n/g, '<br/>');
};

const Service = () => {
  const { id } = useParams();
  const {
    data: singleServiceData,
    error: singleServiceError,
    isLoading: singleServiceLoading,
  } = useFetchData(`service-id?id=${id}`);
  const isArabic = i18next.language === "ar";
  const sliderRef = useRef(null);
  const { language } = useContext(MyContext);
  useBodyScroll(singleServiceLoading);

  const handlePrev = useCallback(() => {
    if (!sliderRef.current) return;
    sliderRef.current.swiper.slidePrev();
  }, []);

  const handleNext = useCallback(() => {
    if (!sliderRef.current) return;
    sliderRef.current.swiper.slideNext();
  }, []);

  if (singleServiceError) {
    return <ErrorMessageNetwork />;
  }

  return (
    <>
      {language || singleServiceLoading ? (
        <Loaders />
      ) : (
        <>
          <Meta
            title={singleServiceData?.title}
            description={singleServiceData?.description}
          />
          <ScrollToTop/>
          <PagesBanner />

          {/* Main container with flex layout and proper padding */}
          <div className="flex flex-col px-4 md:flex-row md:px-[2rem] w-full gap-4 md:gap-[3rem] mx-auto">
            {/* Left column - Content section */}
            <div className="md:flex-1 md:max-w-[60%]">
              <div className="product-title">
                <h1
                  className={`text-[var(--color-secondary)] font-light md:text-[2.5rem] text-[1.5rem] ${
                    isArabic ? "" : "tracking-[0.2rem]"
                  }`}
                >
                  {singleServiceData?.title}
                </h1>
                <div className="flex flex-row flex-wrap">
                  <div className="product-description">
                    <p
                      dangerouslySetInnerHTML={{
                        __html: cleanDescription(singleServiceData?.description)
                      }}
                      className={`w-full whitespace-pre-line text-start md:text-justify font-light leading-relaxed md:leading-normal text-[var(--color-primary)] mt-3 md:mt-[2rem] text-[1.1rem] md:text-[1.3rem]`}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right column - Slider section */}
            <div className="w-full md:flex-1 md:max-w-[40%] flex items-center justify-center flex-col">
              <Swiper
                ref={sliderRef}
                autoplay={{
                  delay: 3000,
                  disableOnInteraction: false,
                }}
                loop={true}
                slidesPerView={1}
                className="mySwiper mt-0 md:mt-[2.5rem] w-full"
                pagination={{ clickable: true }}
                modules={[EffectFade, Autoplay]}
              >
                {singleServiceData?.image?.map((imgObj, index) => (
                  <SwiperSlide key={index}>
                    <img
                      className="h-[35vh] md:h-[45vh] object-cover w-full rounded-lg md:rounded-none"
                      src={imgObj}
                      alt="Gallery"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
              <div className="mt-[1rem] flex justify-center items-center text-center mx-2">
                <FaRegCircle
                  size={"10px"}
                  className="mx-2 cursor-pointer hover:text-[var(--color-secondary)] text-[var(--color-primary)] transition-all duration-300"
                  onClick={handlePrev}
                />
                <FaRegCircle
                  size={"10px"}
                  className="cursor-pointer hover:text-[var(--color-secondary)] text-[var(--color-primary)] transition-all duration-300"
                  onClick={handleNext}
                />
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Service;