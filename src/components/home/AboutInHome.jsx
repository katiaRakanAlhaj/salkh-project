import { Fade } from "react-awesome-reveal";
import i18next from "i18next";
import DOMPurify from "dompurify";

function AboutInHome({ aboutData }) {
  const isArabic = i18next.language == "ar";
  return (
    <>
      {aboutData?.map((about) => (
        <div key={about.id}>
          <Fade triggerOnce duration={1000} direction="up">
            <div className="container flex md:flex-row flex-col md:items-stretch gap-5 md:gap-12 px-4 md:px-[5rem]">
              <div className="md:flex-1 min-w-0">
                <h1
                  className={`uppercase text-[2rem] md:text-[2.7rem] ${
                    isArabic ? "" : "tracking-[0.5rem]"
                  }`}
                >
                  {isArabic ? (
                    <>
                      من{" "}
                      <span className="text-[var(--color-secondary)]">نحن</span>
                    </>
                  ) : (
                    <>
                      about{" "}
                      <span className="text-[var(--color-secondary)]">us</span>
                    </>
                  )}
                </h1>
                <p
                  dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(about.description),
                  }}
                  className="w-full whitespace-pre-line text-start md:text-justify text-[var(--color-primary)] text-[1.1rem] md:text-[1.3rem] leading-relaxed md:leading-normal mt-3 md:mt-5"
                />
              </div>
              <div className="relative md:flex-1 min-w-0 md:min-h-[23rem]">
                <img
                  className="transition-all duration-700 hover:scale-95 w-full aspect-[4/3] sm:aspect-[16/9] object-cover rounded-lg md:aspect-auto md:absolute md:inset-0 md:h-full md:object-cover"
                  src={about.image}
                  alt=""
                />
              </div>
            </div>
          </Fade>
        </div>
      ))}
    </>
  );
}

export default AboutInHome;
