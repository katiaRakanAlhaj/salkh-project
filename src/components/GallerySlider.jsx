import { useRef, useState } from "react";
import { Modal } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Keyboard } from "swiper/modules";
import "swiper/css";
import { IoIosArrowBack, IoIosArrowForward, IoMdClose } from "react-icons/io";
import i18next from "i18next";

const buttonClass =
  "absolute z-10 flex size-11 items-center justify-center rounded-full border border-white/40 bg-black/40 text-[1.3rem] text-white transition-colors duration-300 hover:border-[var(--color-secondary)] hover:bg-[var(--color-secondary)]";

// Full-screen slider over all gallery images, opened at the clicked one.
const GallerySlider = ({ images, startIndex, onClose }) => {
  const isArabic = i18next.language === "ar";
  const swiperRef = useRef(null);
  const [current, setCurrent] = useState(startIndex);
  const hasMany = images.length > 1;

  const PrevIcon = isArabic ? IoIosArrowForward : IoIosArrowBack;
  const NextIcon = isArabic ? IoIosArrowBack : IoIosArrowForward;

  return (
    <Modal
      open
      onClose={onClose}
      aria-label={isArabic ? "معرض الصور" : "Image gallery"}
      slotProps={{ backdrop: { sx: { backgroundColor: "rgba(0,0,0,0.9)" } } }}
    >
      <div dir={isArabic ? "rtl" : "ltr"} className="fixed inset-0 outline-none">
        <Swiper
          dir={isArabic ? "rtl" : "ltr"}
          modules={[Keyboard]}
          keyboard={{ enabled: true }}
          initialSlide={startIndex}
          spaceBetween={24}
          rewind
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          onSlideChange={(swiper) => setCurrent(swiper.activeIndex)}
          className="h-full w-full"
        >
          {images.map((image) => (
            <SwiperSlide key={image.id}>
              {/* Clicking beside the image closes the slider */}
              <div
                className="flex h-full w-full items-center justify-center px-3 py-16 md:px-24"
                onClick={(e) => e.target === e.currentTarget && onClose()}
              >
                <img
                  src={image.image}
                  alt=""
                  className="max-h-full max-w-full select-none rounded-lg object-contain"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <button
          type="button"
          onClick={onClose}
          aria-label={isArabic ? "إغلاق" : "Close"}
          className={`${buttonClass} end-4 top-4`}
        >
          <IoMdClose />
        </button>

        {hasMany && (
          <>
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label={isArabic ? "الصورة السابقة" : "Previous image"}
              className={`${buttonClass} start-3 top-1/2 -translate-y-1/2 md:start-8`}
            >
              <PrevIcon />
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label={isArabic ? "الصورة التالية" : "Next image"}
              className={`${buttonClass} end-3 top-1/2 -translate-y-1/2 md:end-8`}
            >
              <NextIcon />
            </button>
            <p
              dir="ltr"
              className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 text-[1rem] text-white"
            >
              {current + 1} / {images.length}
            </p>
          </>
        )}
      </div>
    </Modal>
  );
};

export default GallerySlider;
