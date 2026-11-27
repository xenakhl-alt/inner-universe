"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { profile } from "@/content/profile";
import type { Dict } from "@/lib/dictionaries";
import type { Lang } from "@/lib/i18n";
import { sceneState } from "@/lib/sceneState";

export function Journey({ lang, t }: { lang: Lang; t: Dict }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    sceneState.follow = true;
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const total = el.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-el.getBoundingClientRect().top, 0), Math.max(total, 1));
      sceneState.target = scrolled / Math.max(total, 1);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      sceneState.follow = false;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="journey" ref={ref}>
      {t.chapters.map((chapter) => (
        <section key={chapter.id} id={chapter.id} className="chapter">
          <p className="index">{chapter.index}</p>
          <p className="kicker">{chapter.kicker}</p>
          <h1>{chapter.title}</h1>
          <p className="lead">{chapter.text}</p>
          {chapter.id === "emotions" ? (
            <ol className="topics">
              {t.services.map((service) => (
                <li key={service.id}>
                  <span>{service.title}</span>
                  <em>{t.proposed}</em>
                </li>
              ))}
            </ol>
          ) : null}
          {chapter.id === "discovery" && !profile.bio ? <p className="gap">{t.gap}</p> : null}
          {chapter.cta && chapter.href ? (
            <Link className="cta" href={`/${lang}${chapter.href}`}>
              {chapter.cta}
            </Link>
          ) : null}
        </section>
      ))}
    </div>
  );
}
