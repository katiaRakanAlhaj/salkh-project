import { useContext, useState } from "react";
import { styled } from "@mui/system";
import PagesBanner from "../components/PagesBanner";
import { Fade } from "react-awesome-reveal";
import useFetchData from "../hooks/useFetchData";
import { MyContext } from "../components/store";
import useBodyScroll from "../hooks/useBodyScoll";
import i18next from "i18next";
import Meta from "../pages/meta/meta";
import Loaders from "../components/loader/loaders";
import GallerySlider from "../components/GallerySlider";
import ErrorMessageNetwork from "../components/ErrorMessageNetwork/ErrorMessageNetwork";
import ScrollToTop from "../components/ScrollToTop";
const StyledImage = styled("img")(({ theme }) => ({
  width: "95%",
  height: "100%",
  border: "none",
  borderRadius: theme.shape.borderRadius,
  cursor: "pointer",
  transition: "transform 0.3s",
  "&:hover": {
    transform: "scale(1.05)",
  },
  backgroundColor: "transparent",
  backgroundSize: "cover",
  "@media (max-width: 1023.98px)": {
    width: "100%",
  },
}));

const Gallery = () => {
  // Index of the clicked image; null while the slider is closed.
  const [openIndex, setOpenIndex] = useState(null);
  const {
    data: galleriesData,
    isLoading: galleriesLoading,
    error: galleriesError,
  } = useFetchData("gallery");

  const isArabic = i18next.language === "ar";
  const { language } = useContext(MyContext);

  useBodyScroll(galleriesLoading);
  if (galleriesError) return <ErrorMessageNetwork />;
  return (
    <>
      {language || galleriesLoading ? (
        <Loaders />
      ) : galleriesError ? null : (
        <>
          <Meta title={isArabic ? "المعرض" : "Gallery"} />
          <ScrollToTop />
          <PagesBanner />
          <Fade duration={1000} cascade damping={0.5}>
            <h1
              className={`uppercase text-[2rem] md:text-[2.7rem] px-4 md:px-[5rem] mb-3 md:mb-[1rem] ${
                isArabic ? "" : "tracking-[0.5rem]"
              }`}
            >
              {isArabic ? (
                <>
                  المع<span className="text-[var(--color-secondary)]">رض</span>
                </>
              ) : (
                <>
                  Gall<span className="text-[var(--color-secondary)]">ery</span>
                </>
              )}
            </h1>
            <div className="px-4 md:px-[5rem] grid sm:grid-cols-2 gap-x-3 gap-y-5">
              {galleriesData.map((galleryData, index) => (
                <StyledImage
                  key={galleryData.id}
                  src={galleryData.image}
                  onClick={() => setOpenIndex(index)}
                />
              ))}
            </div>
          </Fade>
          {openIndex !== null && (
            <GallerySlider
              images={galleriesData}
              startIndex={openIndex}
              onClose={() => setOpenIndex(null)}
            />
          )}
        </>
      )}
    </>
  );
};

export default Gallery;
