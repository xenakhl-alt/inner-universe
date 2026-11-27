export const langs = ["ru", "en", "uz"] as const;
export type Lang = (typeof langs)[number];

export function isLang(value: string): value is Lang {
  return langs.includes(value as Lang);
}

export function htmlLang(lang: Lang): string {
  if (lang === "uz") return "uz-Latn";
  return lang;
}

export function localeOf(lang: Lang): string {
  if (lang === "ru") return "ru_RU";
  if (lang === "uz") return "uz_UZ";
  return "en_US";
}
