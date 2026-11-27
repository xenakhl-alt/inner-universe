import { notFound } from "next/navigation";
import { AboutScreen } from "@/components/Screens";
import { dictionary } from "@/lib/dictionaries";
import { isLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = dictionary(lang);
  return pageMeta(lang, "/about", t.about.title, t.meta.description);
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return <AboutScreen lang={lang} t={dictionary(lang)} />;
}
