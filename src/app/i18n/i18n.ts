import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import * as Localization from "expo-localization";
import { resources } from "./resources";

const fallback = "en";

function detectLanguage() {
  const locales = Localization.getLocales();
  const first = locales?.[0]?.languageCode ?? fallback;
  if (first === "he" || first === "hu" || first === "en") return first;
  return fallback;
}

export const initialLang = detectLanguage();

i18n.use(initReactI18next).init({
  resources,
  lng: initialLang,
  fallbackLng: fallback,
  interpolation: { escapeValue: false },
});

export default i18n;
