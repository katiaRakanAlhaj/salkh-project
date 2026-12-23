import { useContext } from "react";
import PagesBanner from "../components/PagesBanner";
import AboutInHome from "../components/home/AboutInHome";
import Team from "../components/Team";
import ScrollToTop from "../components/ScrollToTop";
import i18next from "i18next";
import useFetchData from "../hooks/useFetchData";
import { MyContext } from "../components/store";
import useBodyScoll from "../hooks/useBodyScoll";
import Meta from "./meta/meta";
import Loader from "../components/loader/loaders";
import Title from "../components/title/title";
import ErrorMessageNetwork from "../components/ErrorMessageNetwork/ErrorMessageNetwork";

function About() {
  const isArabic = i18next.language === "ar";
  const {
    data: teamsData,
    isLoading: loadingTeam,
    error: teamError,
  } = useFetchData("our-team");
  const { data: contactData , isLoading:contactDataLoading , error:contactDataError } = useFetchData("contact_info");
  const {
    data: aboutData,
    isLoading: loadingAbout,
    error: AboutError,
  } = useFetchData("about");

  const isLoadingCombined = loadingAbout || loadingTeam || contactDataLoading;
  const ErrorCombined = AboutError || teamError || contactDataError;
  const { language } = useContext(MyContext);

  useBodyScoll(isLoadingCombined);

  if (language || isLoadingCombined) {
    return <Loader />;
  }
  if (ErrorCombined) {
    return <ErrorMessageNetwork/>
  }
  const hasTeamData = teamsData && teamsData.length > 0;
  return (
    <>
      <Meta
        title={isArabic ? "من نحن" : "About us"}
        description={aboutData?.[0]?.description}
      />
      <ScrollToTop />
      <div className="">
        <PagesBanner />
        <AboutInHome aboutData={aboutData} />
        {hasTeamData && (
          <div className="px-4 md:px-[5rem] mt-10 md:mt-32">
            <Title
              text={isArabic ? "فريق" : "Our"}
              secondaryText={isArabic ? "نا" : "Team"}
            />
            <div>
              <Team teamsData={teamsData} contactData={contactData} />
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default About;
