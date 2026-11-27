import { notFound } from "next/navigation";
import { isLang } from "@/lib/i18n";

export function generateStaticParams() {
  return [{ lang: "ru" }, { lang: "en" }, { lang: "uz" }];
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return children;
}
