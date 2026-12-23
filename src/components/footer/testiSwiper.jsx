import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";


// import required modules
import { Pagination } from "swiper/modules";
import TestiCard from "./tsetiCard";

const TestiSwpier = () => {
    const pagination = {
      clickable: true,
      renderBullet: function (index, className) {
        return '<span class="!my-5 ' + className + '">' + "</span>";
      },
    };
  
    return (
      <>
        <Swiper
          pagination={pagination}
          modules={[Pagination]}
          className="footer mySwiper "
          slidesPerView={1}
        >
          <SwiperSlide>
            <TestiCard />
          </SwiperSlide>
        </Swiper>
      </>
    );
  };
  export default TestiSwpier