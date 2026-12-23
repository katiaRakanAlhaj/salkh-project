import { useEffect, useState } from "react";
import { IoIosArrowUp } from "react-icons/io";
import i18next from "i18next";

const ScrollProgressCircle = ({ isTop }) => {
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    setScrollProgress(scrollPercent);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (scrollProgress / 100) * circumference;
const isArabic = i18next.language == 'ar'
  return (
    <div
      className={`fixed bottom-4 md:bottom-8 w-[3.2rem] h-[3.2rem] cursor-pointer flex justify-center items-center rounded-full z-[999] transition-all duration-500 ${
        isTop ? "!-bottom-[20rem]" : ""
      } ${isArabic?'left-4 md:left-8' : 'right-4 md:right-8'}`}
      onClick={scrollToTop}
    >
      <svg className="absolute transform -rotate-90" width="100" height="100">
        <circle
          className="transition-all duration-350 transform origin-center stroke-curren"
          stroke="lightgray"
          strokeWidth="1"
          fill="transparent"
          r={radius}
          cx="50"
          cy="50"
        />
        <circle
          className="progress-ring__circle"
          stroke="#A07855"
          strokeWidth="1"
          fill="transparent"
          r={radius}
          cx="50"
          cy="50"
          style={{
            strokeDasharray: circumference,
            strokeDashoffset: offset,
          }}
        />
      </svg>
      <IoIosArrowUp color="#b09677" className="size-[1.1rem]" />
    </div>
  );
};

export default ScrollProgressCircle;
