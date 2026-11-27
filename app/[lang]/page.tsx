import { notFound } from "next/navigation";
import { Journey } from "@/components/Journey";
import { dictionary } from "@/lib/dictionaries";
import { isLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

export function generateStaticParams() {
  return [{ lang: "ru" }, { lang: "en" }, { lang: "uz" }];
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = dictionary(lang);
  return pageMeta(lang, "/", t.chapters[0].title, t.meta.description);
}

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return <Journey lang={lang} t={dictionary(lang)} />;
}
