import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";
import { langs } from "@/lib/i18n";

export const dynamic = "force-static";

const site = process.env.NEXT_PUBLIC_SITE_URL || "https://xenakhl-alt.github.io/inner-universe";
const paths = ["", "/about", "/directions", "/consultations", "/approach", "/reviews", "/blog", "/faq", "/contacts", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  for (const lang of langs) {
    for (const path of paths) {
      entries.push({
        url: `${site}/${lang}${path}/`,
        alternates: {
          languages: Object.fromEntries(langs.map((code) => [code, `${site}/${code}${path}/`])),
        },
      });
    }
    for (const post of profile.posts) {
      entries.push({ url: `${site}/${lang}/blog/${post.slug}/` });
    }
  }
  return entries;
}
