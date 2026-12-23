import { useContext } from "react";
import i18next from "i18next";
import useFetchData from "../hooks/useFetchData";
import { useParams } from "react-router-dom";
import { getSocialLinks } from "./solcial/socialLinks";
import { MyContext } from "./store";
import PagesBanner from "./PagesBanner";
import useBodyScroll from "../hooks/useBodyScoll";
import Meta from "../pages/meta/meta";
import DOMPurify from "dompurify";

const SingleTeam = () => {
  const { id } = useParams();
  const {
    data: teamData,
    isLoading: singleTeamLoading,
    error: singleTeamError,
  } = useFetchData(`team-id?id=${id}`);
  const isArabic = i18next.language === "ar";
  const { data: contactData } = useFetchData("contact_info");  
  const { language } = useContext(MyContext);
  useBodyScroll(singleTeamLoading);

  return (
    <>
      {language || singleTeamLoading ? (
        <div className="flex justify-center items-center h-screen">
          <div className="animate-spin rounded-full h-14 w-14 border-t-2 border-b-2 border-gray-500"></div>
        </div>
      ) : singleTeamError ? null : (
        <>
          <Meta title={teamData.name} description={teamData.description} />
          <PagesBanner />
          <div className="cont">
            <h1
              className={`uppercase text-[2rem] md:text-[2.7rem] px-4 md:px-8 mb-2 ${
                isArabic ? "" : "tracking-[0.5rem]"
              }`}
            >
              {isArabic ? (
                <>
                  تفاصيل <span className="text-[var(--color-secondary)]">الفريق</span>
                </>
              ) : (
                <>
                  team <span className="text-[var(--color-secondary)]">details</span>
                </>
              )}
            </h1>
            <div className="flex flex-col md:flex-row px-4 md:px-8">
              <div className="flex-shrink-0 w-full md:w-5/12">
                <img
                  src={teamData.image}
                  className="w-full h-auto" // Ensure the image is responsive
                  alt="Team Image"
                />
              </div>
              <div className="bg-[#f8f9fa] p-4 md:py-0 md:px-6">
                <div className="flex flex-col w-full md:w-7/12 md:mt-10 gap-2">
                  <p
                    className={`text-[#272727] text-[30px] font-light uppercase ${
                      isArabic ? "" : "tracking-[0.2rem]"
                    } md:whitespace-nowrap`} // Add this class to prevent wrapping
                  >
                    {teamData.name}
                  </p>
                  <p
                    className={`text-[var(--color-primary)] text-[15px] font-light ${
                      isArabic ? "" : "tracking-[0.2rem]"
                    }`}
                  >
                    {teamData.study}
                  </p>
                  <p
                    className={`text-[var(--color-primary)] text-[15px] font-light ${
                      isArabic ? "" : "tracking-[0.2rem]"
                    }`}
                  >
                    {teamData.work}
                  </p>
                  <p
                   dangerouslySetInnerHTML={{
                                      __html: DOMPurify.sanitize(teamData.description),
                                    }}
                    className={`text-[var(--color-primary)] text-[15px] mt-[1.5rem] font-light whitespace-pre-line${
                      isArabic ? "" : "tracking-[0.1rem]"
                    }`}
                  />
                 
                  {contactData.map((contact, index) => (
                    <div className="flex mt-[2rem] gap-2 " key={index}>
                      {getSocialLinks(contact.socials).map(
                        ({ name, label, href, Icon }) => (
                          <a
                            key={name}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={label}
                            className="rounded-full border-[#9b9999] size-[2.5rem] flex items-center justify-center text-[#9b9999] border-[0.1rem] hover:border-[var(--color-secondary)] hover:text-[var(--color-secondary)] transition-all duration-300"
                          >
                            <Icon size={name === "youtube" || name === "instagram" ? "1.5rem" : "1em"} />
                          </a>
                        )
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default SingleTeam;
