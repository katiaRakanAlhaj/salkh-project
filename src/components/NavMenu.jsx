import { NavLink, useLocation } from "react-router-dom";
import i18next from "i18next";
import { useTranslation } from "react-i18next";
import i18n from "../../i18n";
import { useContext } from "react";
import useFetchData from "../hooks/useFetchData";
import useMenuItems from "../hooks/useMenuItems";
import { MyContext } from "./store";
import NavMenuSocialIcons from "./solcial/navMenuSocialIcon";

function NavMenu() {
  const items = useMenuItems();
  const { language, setLanguage } = useContext(MyContext);
  // const [language,setLang]=useState(false)
  const { pathname } = useLocation();
  const handleChange = () => {
    if (i18n.language === "ar") {
      i18n.changeLanguage("en");
      localStorage.setItem("language", "en");
      setLanguage(true);
      // i18next.on("languageChanged",()=>setLang(true))
      window.location.reload();
    } else {
      i18n.changeLanguage("ar");
      localStorage.setItem("language", "ar");
      setLanguage(true);
      window.location.reload();
    }
  };
  const { t } = useTranslation();
  const isArabic = i18next.language === "ar";
  const { data: sidebarData } = useFetchData("sidebar");
  const { data: contactData } = useFetchData("contact_info");
  if (language) {
    return <div className="flex justify-center items-center h-screen"></div>;
  }
  return (
    // Add return statement here
    <div
      style={{
        scrollbarWidth: "none",
        backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${sidebarData[0]?.image})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "scroll",
        width: "20%",
      }}
      className={`fixed overflow-x-hidden bottom-0 top-0 ${
        isArabic ? "right-0" : "left-0"
      }`}
    >
      {/* {language&&<div className="fixed top-0 bg-black size-full"></div>} */}
      <div className="w-full h-full flex flex-col justify-between relative">
        <div className="flex flex-col mt-[2rem] justify-center items-center">
          {sidebarData.map((sidebar) => (
            <div
              key={sidebar.id}
              className="flex justify-center flex-col items-center gap-y-5 py-3"
            >
              <img
                className="object-contain w-[14rem]"
                src={sidebar.logo}
                alt="Logo"
              />
              <h1
                className={`text-[1.6rem] text-[var(--color-secondary)] uppercase ${
                  isArabic ? "" : "tracking-[0.5rem]"
                }`}
              >
                {sidebar.title}
              </h1>
              <p
                className={`text-[1rem] text-center text-[var(--color-secondary)] font-light mb-[1rem] uppercase ${
                  isArabic ? "" : "tracking-[0.27rem]"
                }`}
              >
                {sidebar.description.split("\n").map((line, index) => (
                  <span key={index}>
                    {line}
                    {index < sidebar.description.split("\n").length - 1 && (
                      <br />
                    )}
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>
        <div className="px-[2rem] flex flex-col gap-y-8 items-start justify-center z-10">
          {items.map((item, idx) => (
            <div className="relative" key={idx}>
              <NavLink
                to={item.link}
                className={`uppercase hover:text-[var(--color-secondary)] font-extralight text-[1rem] ${
                  pathname === item.link
                    ? "text-[var(--color-secondary)]"
                    : "text-white"
                } ${isArabic ? "" : "tracking-[0.5rem]"}`}
              >
                {t(item.title)}
              </NavLink>
              <div className="absolute w-[15rem] h-[0.01rem] -bottom-2 bg-white/20"></div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center text-center mt-[2rem] mb-[1.5rem]">
          <label
            className={`relative inline-flex items-center cursor-pointer ${
              isArabic ? "gap-5" : "gap-2"
            }`}
          >
            {isArabic ? (
              <>
                <span
                  className={`text-white uppercase font-light hover:text-[var(--color-secondary)] ${
                    isArabic ? "" : "tracking-[0.3rem]"
                  }`}
                >
                  {t("arabic")}
                </span>
                <input
                  type="checkbox"
                  className="sr-only"
                  onChange={handleChange}
                  checked={i18next.language === "ar"}
                />
                <div className="w-[50px] h-6 bg-transparent border border-gray-300 opacity-1 rounded-full flex items-center justify-between p-1 transition-colors duration-200">
                  <div className="flex items-center">
                    <div
                      className={`flex items-center bg-gray-600 justify-center text-center w-4 h-4 rounded-full transition-transform duration-200`}
                    ></div>
                  </div>
                </div>
                <span
                  className={`text-white uppercase font-light hover:text-[var(--color-secondary)] ${
                    isArabic ? "" : "tracking-[0.3rem]"
                  }`}
                >
                  {t("english")}
                </span>
              </>
            ) : (
              <>
                <span
                  className={`text-white uppercase font-light hover:text-[var(--color-secondary)] ${
                    isArabic ? "tracking-[0.1rem]" : "tracking-[0.3rem]"
                  }`}
                >
                  {t("english")}
                </span>
                <input
                  type="checkbox"
                  className="sr-only"
                  onChange={handleChange}
                  checked={i18next.language === "ar"}
                />
                <div className="w-[50px] h-6 bg-transparent border border-gray-300 opacity-1 rounded-full flex items-center justify-between p-1 transition-colors duration-200">
                  <div className="flex items-center">
                    <div
                      className={`flex items-center bg-gray-600 justify-center text-center w-4 h-4 rounded-full transition-transform duration-200`}
                    ></div>
                  </div>
                </div>
                <span style={{fontFamily:'Noto Kufi Arabic, sans-serif'}}
                  className={`text-white uppercase font-light mx-[0.5rem] hover:text-[var(--color-secondary)] ${
                    isArabic ? "" : "tracking-[0.3rem]"
                  }`}
                >
                  {t("arabic")}
                </span>
              </>
            )}
          </label>
        </div>
        {contactData.map((contact, index) => (
          <NavMenuSocialIcons key={index} contact={contact} /> // Use the new SocialIcons component
        ))}
      </div>
      <div className="h-10"></div>
    </div>
  );
}

export default NavMenu;
