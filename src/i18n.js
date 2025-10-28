import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import enJSON from "./locale/en.json";
import arJSON from "./locale/ar.json";

// 🔹 Get saved language or default to English
const savedLanguage = localStorage.getItem("language") || "ar";

i18n.use(initReactI18next).init({
    resources: {
        en: { translation: enJSON },
        ar: { translation: arJSON },
    },
    lng: savedLanguage,
    fallbackLng: "ar",
    interpolation: { escapeValue: false },
});

export default i18n;
