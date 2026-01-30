import * as Localization from "expo-localization";
import { I18n } from "i18n-js";

import en from "./strings/en.json";
import ms from "./strings/ms.json";

export const i18n = new I18n({
  en,
  ms,
});

i18n.enableFallback = true;

export function setLocale(locale?: string) {
  const device = Localization.getLocales()?.[0]?.languageCode ?? "en";
  const normalized = (locale ?? device).startsWith("ms") ? "ms" : "en";
  i18n.locale = normalized;
}

export function t(key: keyof typeof en | string, options?: any) {
  return i18n.t(key, options);
}
