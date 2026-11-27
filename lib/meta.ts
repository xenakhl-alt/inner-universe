import type { Metadata } from "next";
import { langs, localeOf, type Lang } from "./i18n";

const site = process.env.NEXT_PUBLIC_SITE_URL || "https://xenakhl-alt.github.io/inner-universe";

export function pageMeta(lang: Lang, path: string, title: string, description: string): Metadata {
  const suffix = path === "/" ? "/" : path.endsWith("/") ? path : `${path}/`;
  const canonical = `${site}/${lang}${suffix === "/" ? "/" : suffix}`;
  const languages: Record<string, string> = {};
  for (const code of langs) {
    languages[code === "uz" ? "uz-Latn" : code] = `${site}/${code}${suffix === "/" ? "/" : suffix}`;
  }
  languages["x-default"] = `${site}/ru${suffix === "/" ? "/" : suffix}`;
  return {
    title,
    description,
    alternates: { canonical, languages },
    openGraph: {
      title,
      description,
      url: canonical,
      locale: localeOf(lang),
      type: "website",
      siteName: "The Inner Universe",
    },
  };
}
