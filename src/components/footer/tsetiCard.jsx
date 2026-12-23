import { useRef, useCallback } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import useFetchData from "../../hooks/useFetchData";
import { FaRegCircle } from "react-icons/fa6";
const TestiCard = () => {
    const sliderRef = useRef(null);
    const { data: testimonialData } = useFetchData("testimonies");
    const handlePrev = useCallback(() => {
      if (!sliderRef.current) return;
      sliderRef.current.swiper.slidePrev();
    }, []);
    const handleNext = useCallback(() => {
      if (!sliderRef.current) return;
      sliderRef.current.swiper.slideNext();
    }, []);
    return (
      <>
        <Swiper
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          loop={true}
          ref={sliderRef}
          slidesPerView={1} // Change this to the number of slides you want to show at once
          spaceBetween={30}
          className="!z-0 w-full h-auto mySwiper"
        >
          {testimonialData.map((testimonial) => (
            <SwiperSlide key={testimonial.id} className="bg-[white] max-sm:mt-[2rem]">
              <div>
                <p className="text-[var(--color-primary)] text-start text-[1.1rem] font-light mt-4">
                  {testimonial.description}
                </p>
                <div className="flex text-start items-center gap-x-5 mt-10">
                  <img
                    className="rounded-full !size-[4rem]"
                    src={testimonial.image}
                    alt={testimonial.name}
                  />
                  <div className="text-[var(--color-primary)] text-[1rem]">
                    <p>{testimonial.name}</p>
                    <p>{testimonial.work}</p>
                  </div>
                  <div className="mt-[6rem] flex justify-center items-center text-center mx-2">
                    <FaRegCircle
                      size={"10px"}
                      className="text-[var(--color-primary)] mx-1 cursor-pointer hover:text-[var(--color-secondary)] transition-all duration-300"
                      onClick={handlePrev}
                    />
                    <FaRegCircle
                      size={"10px"}
                      className="text-[var(--color-primary)] cursor-pointer hover:text-[var(--color-secondary)] transition-all duration-300"
                      onClick={handleNext}
                    />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </>
    );
  };
  export default TestiCard;