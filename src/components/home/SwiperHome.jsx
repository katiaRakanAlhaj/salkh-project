import { useCallback, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { EffectFade, Autoplay } from "swiper/modules"; // Import Autoplay
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";
import { Slide } from "react-awesome-reveal";
import i18next from "i18next";
import DOMPurify from 'dompurify';

function SwiperHome({ swiperHomeData }) {
  const isArabic = i18next.language === "ar";
  const handlePrev = useCallback(() => {
    if (!sliderRef.current) return;
    sliderRef.current.swiper.slidePrev();
  }, []);
  const handleNext = useCallback(() => {
    if (!sliderRef.current) return;
    sliderRef.current.swiper.slideNext();
  }, []);
  const sliderRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const onSlideChange = (swiper) => {
    setCurrentIndex(swiper.activeIndex);
  };

  return (
    <div className="relative md:h-[100vh] h-[60vh] md:mb-[6rem] mb-6">
      <Swiper
        ref={sliderRef}
        spaceBetween={30}
        effect={"fade"}
        fadeEffect={{ crossFade: true }}
        modules={[EffectFade, Autoplay]} // Add Autoplay module here
        className="mySwiper md:h-[100vh] h-[60vh]"
        dir={isArabic ? "ltr" : "rtl"}
        onSlideChange={onSlideChange}
        autoplay={{
          delay: 3000, // Delay in milliseconds
          disableOnInteraction: false, // Continue autoplay after user interactions
        }}
      >
        {swiperHomeData?.map((swiperData, idx) => (
          <SwiperSlide key={idx} className="relative">
            <div className="absolute top-0 left-0 right-0 bottom-0 bg-black/40 z-10"></div>
            <Slide
              cascade
              className={`absolute flex flex-col text-end  top-1/2 mt-[-2rem] ${
                isArabic
                  ? "right-5 left-5 md:right-16 md:left-auto"
                  : "left-5 right-5 md:left-16 md:right-auto"
              } z-20`}
              direction="up"
            >
              <div className="space-y-2">
                <h1
                  className={`md:text-[2.2rem] text-[1.5rem] uppercase text-white
           `}
                  style={{ whiteSpace: "" }}
                >
                  {swiperData.title}
                </h1>
                <p
                  dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(swiperData.description),
                  }}
                  className={`md:text-[1.6rem] text-[1rem] text-white font-extralight`}
                  style={{ whiteSpace: "" }}
                />
              </div>
            </Slide>
            <img
              className="absolute top-0 left-0 w-full h-full object-cover" // Updated class
              src={swiperData?.image}
              alt={swiperData.description}
            />
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="absolute p-5 md:p-10 gap-x-1 flex bottom-0 z-40">
        <div
          className={`border-white/30 cursor-pointer border-[0.01rem] transition-all duration-300 group flex justify-center items-center rounded-full size-[2.7rem] ${
            currentIndex === 0
              ? "opacity-50 cursor-not-allowed"
              : "hover:scale-90 hover:border-[var(--color-secondary)]"
          }`}
          onClick={currentIndex > 0 ? handlePrev : undefined}
        >
          {isArabic ? (
            <IoIosArrowForward
              className={`size-[1.2rem] transition-all duration-300 text-[#a7a4a3]`}
            />
          ) : (
            <IoIosArrowBack className="size-[1.2rem] transition-all duration-300 text-[#a7a4a3]" />
          )}
        </div>
        <div
          className={`border-white/30 cursor-pointer border-[0.01rem] transition-all duration-300 group flex justify-center items-center rounded-full size-[2.7rem] ${
            currentIndex === swiperHomeData.length - 1
              ? "opacity-50 cursor-not-allowed"
              : "hover:scale-90 hover:border-[var(--color-secondary)]"
          }`}
          onClick={
            currentIndex < swiperHomeData.length - 1 ? handleNext : undefined
          }
        >
          {isArabic ? (
            <IoIosArrowBack className="size-[1.2rem] transition-all duration-300 text-[#a7a4a3]" />
          ) : (
            <IoIosArrowForward className="size-[1.2rem] transition-all duration-300 text-[#a7a4a3]" />
          )}
        </div>
      </div>
    </div>
  );
}

export default SwiperHome;
