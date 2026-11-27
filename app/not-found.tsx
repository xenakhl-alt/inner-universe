import Link from "next/link";
import { dictionary } from "@/lib/dictionaries";

export default function NotFound() {
  const t = dictionary("ru");
  return (
    <article className="sheet">
      <p className="kicker">404</p>
      <h1>{t.notFound.title}</h1>
      <p className="lead">{t.notFound.text}</p>
      <Link className="cta" href="/ru/">{t.notFound.home}</Link>
    </article>
  );
}
