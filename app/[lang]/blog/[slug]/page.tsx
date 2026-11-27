import { notFound } from "next/navigation";
import { PostScreen } from "@/components/Screens";
import { profile } from "@/content/profile";
import { dictionary } from "@/lib/dictionaries";
import { isLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

export function generateStaticParams() {
  return profile.posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  if (!isLang(lang)) return {};
  const t = dictionary(lang);
  const post = profile.posts.find((item) => item.slug === slug);
  return pageMeta(lang, `/blog/${slug}`, post?.title || t.blog.draft, t.meta.description);
}

export default async function Page({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  if (!profile.posts.some((item) => item.slug === slug)) notFound();
  return <PostScreen lang={lang} t={dictionary(lang)} slug={slug} />;
}
