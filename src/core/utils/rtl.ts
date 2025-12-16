import { I18nManager } from "react-native";

export const RTL_LANGS = new Set(["he"]);

export function isRtlLang(lang: string) {
  return RTL_LANGS.has(lang);
}

export function applyRtlIfNeeded(lang: string) {
  const shouldBeRtl = isRtlLang(lang);
  if (I18nManager.isRTL !== shouldBeRtl) {
    I18nManager.allowRTL(shouldBeRtl);
    I18nManager.forceRTL(shouldBeRtl);
    return true;
  }
  return false;
}
