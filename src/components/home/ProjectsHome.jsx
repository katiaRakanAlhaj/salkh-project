import { Link } from "react-router-dom";
import i18next from "i18next";
import { GoArrowLeft, GoArrowRight } from "react-icons/go";
import { useCallback, useContext } from "react";
import { MyContext } from "../store";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Pagination } from "swiper/modules";
import { FaRegCircle } from "react-icons/fa6";
import Title from "../title/title";
import Loaders from "../../components/loader/loaders";
import DOMPurify from "dompurify";

const ProjectsHome = ({ projectsData }) => {
  const isArabic = i18next.language === "ar";

  // Function to truncate title to first 15 characters
  const truncateTitle = (title) => {
    if (typeof title !== "string") {
      return "";
    }
    if (title.length > 30) {
      return `${title.substring(0, 30)}...`;
    }
    return title;
  };

  const getShortenedText = (text) => {
    if (typeof text !== "string") {
      return "";
    }
    const words = text.split(" ");
    if (words.length > 2) {
      return `${words[0]} ${words[1]}...`;
    }
    return text;
  };

  const handlePrev = useCallback(() => {
    if (!sliderRef.current) return;
    sliderRef.current.swiper.slidePrev();
  }, []);
  
  const handleNext = useCallback(() => {
    if (!sliderRef.current) return;
    sliderRef.current.swiper.slideNext();
  }, []);
  
  const { language } = useContext(MyContext);
  const sliderRef = useRef(null);

  if (language) {
    return <Loaders />;
  }

  // Hide the whole section when there are no projects
  if (!Array.isArray(projectsData) || projectsData.length === 0) {
    return null;
  }

  return (
    <>
      <div className="uppercase text-[40px] font-normal text-[#272727] relative leading-[1.2] md:ml-[2.4rem] mt-10 md:mt-[15rem]">
        <div className="px-4 md:px-[2.2rem]">
        <Title text={isArabic ? "مشاريع" : "Our"} secondaryText={isArabic ? "نا" : "Projects"} />

        </div>
      </div>
      <Swiper
        ref={sliderRef}
        modules={[EffectFade, Pagination]}
        className="mySwiper"
        breakpoints={{
          // when window width is >= 640px
          640: {
            slidesPerView: 1,
          },
          // when window width is >= 1024px
          1024: {
            slidesPerView: 2,
          },
        }}
      >
        {projectsData.map((projectData) => (
          <SwiperSlide className="px-4 pt-4 md:pt-[50px]" key={projectData.id}>
            <div className="group inline-block relative w-[100%]">
              <div className="absolute w-full h-full bg-black bg-opacity-50 transition-colors duration-500 ease-out hover:bg-opacity-50"></div>
              <img
                src={
                  projectData.image && projectData.image.length > 0
                    ? projectData.image[0]
                    : ""
                }
                alt=""
                className="w-full h-[35vh] md:h-[50vh] object-cover"
              />
              <div
                className={`absolute transform md:-translate-x-1/2 md:-translate-y-1/2 top-[70%] left-1/4 md:left-1/2  md:text-[1.5rem] font-light text-white pointer-events-none transition-all duration-1000 ease-in-out z-20 group-hover:top-[55%] ${
                  isArabic ? "" : "tracking-[5px]"
                }`}
              >
                {/* Use truncateTitle function here */}
                <p className="text-[var(--color-secondary)] whitespace-nowrap text-ellipsis">
                  {truncateTitle(projectData.title)}
                </p>
                <p 
                  dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(getShortenedText(projectData.description)),
                  }}
                  className="text-[1.2rem]"
                />
              </div>
              <div className="absolute top-[85%] left-1/2 transform -translate-x-1/2 h-[0.25px] w-[20%] bg-[rgb(180,180,180)] z-30 transition-[top,padding] duration-1000 ease-in-out group-hover:top-[75%] group-hover:px-[45%]"></div>
              <div className="text-[2.5rem] text-white cursor-pointer absolute transition-color duration-500 ease-in-out top-[100%] left-[50%] z-[4] group-hover:top-[75%]">
                <Link to={`/project/${projectData.id}`}>
                  {isArabic ? <GoArrowLeft /> : <GoArrowRight />}
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="mt-4 md:mt-[2rem] flex justify-center items-center text-center mx-2">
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
    </>
  );
};

export default ProjectsHome;