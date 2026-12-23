import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import enJSON from "./src/locale/en.json";
import arJSON from "./src/locale/ar.json";

const resources = {
    en: {
        translation: enJSON,
    },
    ar: {
        translation: arJSON,
    },
};

const language = localStorage.getItem("language") || "en";

i18n.use(initReactI18next).init({
    fallbackLng: "en",
    resources: {...resources },
    interpolation: {
        escapeValue: false,
    },
    lng: language,
}, (err) => {
    if (err) return console.log('i18next init error:', err);
    i18n.changeLanguage(language);
});

// Tells browsers and search engines which language the page is in.
document.documentElement.lang = language;

export default i18n;