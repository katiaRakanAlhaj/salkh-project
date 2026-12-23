import * as React from "react";
import Drawer from "@mui/material/Drawer";
import Button from "@mui/material/Button";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import { NavLink, useLocation } from "react-router-dom";
import { Box } from "@mui/material";
import i18next from "i18next";
import { useTranslation } from "react-i18next";
import useFetchData from "../hooks/useFetchData";
import useMenuItems from "../hooks/useMenuItems";
import NavMenuSocialIcons from "./solcial/navMenuSocialIcon";
import DOMPurify from "dompurify";

export default function TemporaryDrawer() {
  const items = useMenuItems();
  const { pathname } = useLocation();
  const [open, setOpen] = React.useState(false);

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };
  const { t } = useTranslation();
  const handleChange = () => {
    if (i18next.language === "ar") {
      i18next.changeLanguage("en");
      localStorage.setItem("language", "en");
      window.location.reload();
    } else {
      i18next.changeLanguage("ar");
      localStorage.setItem("language", "ar");
      window.location.reload();
    }
  };
  const isArabic = i18next.language == "ar";
  const { data: sidebarData } = useFetchData("sidebar");
  const { data: contactData } = useFetchData("contact_info");

  const DrawerList = (
    <Box
      sx={{
        scrollbarWidth: "none",
        backgroundImage: ` linear-gradient(to bottom, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)),url(${sidebarData[0]?.image})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "scroll",
        width: "19rem",
        minHeight: "100%",
      }}
      onClick={toggleDrawer(false)}
      className=" overflow-x-hidden  bottom-0 left-0 top-0 "
    >
      <div
        className="w-full flex flex-col gap-y-6 relative"
        dir={isArabic ? "rtl" : "ltr"}
      >
        <div className="flex flex-col mt-4 justify-center items-center">
          {sidebarData.map((sidebar) => (
            <div
              key={sidebar.id}
              className="flex justify-center flex-col items-center gap-y-5 py-3"
            >
              <img
                className="object-contain w-[5rem]"
                src={sidebar.logo}
                alt="Logo"
              />
              <h1
                className={`text-[1.5rem] text-[var(--color-secondary)]  mt-[0.6rem] uppercase ${
                  isArabic ? "" : "tracking-[0.2rem]"
                }`}
              >
                {sidebar.title}
              </h1>
              <p
                dangerouslySetInnerHTML={{
                  __html: DOMPurify.sanitize(sidebar.description),
                }}
                className={`text-[0.8rem] text-white text-center font-light uppercase whitespace-pre-line ${
                  isArabic ? "" : "tracking-[0.2rem]"
                }`}
              />
            </div>
          ))}
        </div>
        <div className="px-[2rem] flex flex-col gap-y-8 items-start justify-center z-10  ">
          {items.map((item) => (
            <div key={item.link} className=" relative">
              <NavLink
                to={item?.link}
                className={` uppercase hover:text-[var(--color-secondary)] font-extralight  text-[1rem] ${
                  pathname === item.link
                    ? "text-[var(--color-secondary)]"
                    : "text-white"
                } ${isArabic ? "" : "tracking-[0.2rem]"}  `}
              >
                {t(item.title)}
              </NavLink>
              <div className="absolute w-[15rem] h-[0.01rem] -bottom-2 bg-white/20"></div>
            </div>
          ))}
          <div className="flex items-center justify-center text-center ">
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
                    className={`text-white uppercase font-light  hover:text-[var(--color-secondary)] ${
                      isArabic ? "" : "tracking-[0.3rem]"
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
                  <span
                    style={{ fontFamily: "Noto Kufi Arabic, sans-serif" }}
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
        </div>
        {contactData.map((contact) => (
          <NavMenuSocialIcons key={contact.id} contact={contact} className="pb-4" />
        ))}
      </div>
      <div className="h-10"></div>

    </Box>
  );

  return (
    <div
      className={`fixed bg-[var(--color-secondary)] rounded-full size-[3rem] flex justify-center top-5  z-50 ${
        isArabic ? "right-5" : "left-5"
      }`}
    >
      <Button onClick={toggleDrawer(true)}>
        <MenuRoundedIcon className="text-white" />
      </Button>
      <Drawer
        anchor={isArabic ? "right" : "left"}
        open={open}
        onClose={toggleDrawer(false)}
      >
        {DrawerList}
      </Drawer>
    </div>
  );
}
