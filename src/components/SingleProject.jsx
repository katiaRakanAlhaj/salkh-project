import { useContext, useState } from "react";
import DOMPurify from 'dompurify';
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useFetchData from "../hooks/useFetchData";
import i18next from "i18next";
import { Modal } from "@mui/material";
import { MyContext } from "./store";
import useBodyScroll from "../hooks/useBodyScoll";
import Meta from "../pages/meta/meta";
import PagesBanner from "./PagesBanner";
import ErrorMessageNetwork from "./ErrorMessageNetwork/ErrorMessageNetwork";

const SingleProject = () => {
  const { id } = useParams();
  const {
    data: singleProjectData,
    isLoading: singleProjectLoading,
    error: singleProjectError,
  } = useFetchData(`project-id?id=${id}`);
  const [open, setOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");
  const handleOpen = (image) => {
    setSelectedImage(image);
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
    setSelectedImage("");
  };
  const { t } = useTranslation();
  const { language } = useContext(MyContext);
  useBodyScroll(singleProjectLoading);
  const isArabic = i18next.language === "ar";
  
  if(singleProjectError){
    return(
      <ErrorMessageNetwork/>
    )
  }
  
  return (
    <>
      {language || singleProjectLoading ? (
        <div className="flex justify-center items-center h-screen">
          <div className="animate-spin rounded-full h-14 w-14 border-t-2 border-b-2 border-gray-500"></div>
        </div>
      ) : singleProjectError ? null : (
        <>
       <Meta
            title={singleProjectData?.title}
            description={singleProjectData?.description}
          />
          <div className="data-bgd">
            <div key={Math.random()} className="full">
             <PagesBanner/>
              <div className="cont">
                <div className="product-title">
                  <h1
                    className={`text-[var(--color-secondary)] ${
                      isArabic ? "" : "tracking-[5px]"
                    } font-light md:text-[40px] text-[1.5rem] px-4 md:px-0 md:ml-[2.4rem] ${
                      isArabic ? "md:pr-5" : "md:pl-5"
                    }`}
                  >
                    {singleProjectData?.title}
                  </h1>
                  <div className="lg:flex mt-3 md:mt-[2rem] gap-[2.5rem] md:flex-row">
                    <div className="product-description">
                      <p
                      dangerouslySetInnerHTML={{
                            __html: DOMPurify.sanitize(singleProjectData?.description)
                        }} 
                        className={`w-full text-start md:text-justify text-[var(--color-primary)] md:w-[45rem] px-4 md:px-0 md:ml-[2.4rem] text-[1.1rem] md:text-[1.3rem] font-thin whitespace-pre-line ${
                          isArabic ? "md:pr-5" : "md:pl-5"
                        }`}
                     />
                       
                    </div>
                    <div className="flex flex-col gap-2 px-4 mt-4 md:gap-[20px] md:px-0 md:mt-0">
                      {singleProjectData?.year && (
                        <p className="font-bold  text-[1.5rem] text-[var(--color-primary)]">
                          <span className="text-[var(--color-secondary)] text-[1.3rem]">
                            {t("Year")}:
                          </span>{" "}
                          {singleProjectData?.year}
                        </p>
                      )}
                      
                      {singleProjectData?.company && (
                        <p className="font-bold text-[1.3rem] text-[var(--color-primary)]">
                          <span className="text-[var(--color-secondary)] text-[1.3rem]">
                            {t("Company")}:
                          </span>{" "}
                          {singleProjectData?.company}
                        </p>
                      )}
                      
                      {singleProjectData?.project_name && (
                        <p className="font-bold text-[1.3rem] text-[var(--color-primary)]">
                          <span className="text-[var(--color-secondary)] text-[1.3rem]">
                            {t("Project Name")}:
                          </span>{" "}
                          {singleProjectData?.project_name}
                        </p>
                      )}
                      
                      {singleProjectData?.location && (
                        <p className="font-bold text-[1.3rem] text-[var(--color-primary)]">
                          <span className="text-[var(--color-secondary)] text-[1.3rem]">
                            {t("Location")}:
                          </span>{" "}
                          {singleProjectData?.location}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="px-4 pt-6 md:px-0 md:ml-[2.4rem] md:pl-[20px] md:pt-[100px] md:pr-[50px] grid sm:grid-cols-2 md:grid-cols-3 gap-4 gap-x-2 gap-y-4">
                    {singleProjectData?.image?.map((img, index) => (
                      <div
                        className="group relative left-0 top-0 w-full h-full"
                        key={index}
                      >
                        <div className="md:w-[23vw] md:h-[28vh] w-full h-[30vh] bg-black/25 absolute opacity-100 pointer-events-none z-[100] group-hover:bg-black/70 group-hover:transition-all group-hover:duration-[270ms] group-hover:ease-[cubic-bezier(0.3,0.1,0.58,1)]"></div>
                        <div className="md:w-[23vw] md:h-[28vh] w-full h-[30vh] top-0 opacity-100 z-[99] overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.3,0.1,0.58,1)]">
                          <img
                            onClick={() => handleOpen(img)}
                            src={img}
                            alt="oamr"
                            className="md:w-[23vw] md:h-[28vh] w-full h-[30vh] relative top-0 left-0 z-[90] object-cover md:object-fill bg-transparent transform scale-105 transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:scale-[1.1]"
                          />
                        </div>
                      </div>
                    ))}
                    <Modal
                      sx={{
                        border: "none !important",
                      }}
                      open={open}
                      onClose={handleClose}
                    >
                      <div className="absolute flex items-center w-[92%] md:w-[70%] !h-[45rem] top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2">
                        <img
                          src={selectedImage}
                          alt="Full size"
                          className="size-full object-contain"
                        />
                      </div>
                    </Modal>
                  </div>
                  <hr className="mt-[2%]" />
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default SingleProject;