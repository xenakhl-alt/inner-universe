"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { dictionary } from "@/lib/dictionaries";
import { isLang, type Lang } from "@/lib/i18n";
import { sceneState } from "@/lib/sceneState";

const Universe = dynamic(() => import("@/components/Universe").then((m) => m.Universe), { ssr: false });

const links = [
  ["", "home"],
  ["/about", "about"],
  ["/directions", "directions"],
  ["/consultations", "consultations"],
  ["/approach", "approach"],
  ["/reviews", "reviews"],
  ["/blog", "blog"],
  ["/faq", "faq"],
  ["/contacts", "contacts"],
] as const;

function useLang(): Lang {
  const path = usePathname() || "/";
  const head = path.split("/").filter(Boolean)[0] ?? "";
  return isLang(head) ? head : "ru";
}

export function Shell({ children }: { children: React.ReactNode }) {
  const lang = useLang();
  const t = dictionary(lang);
  const path = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0.08);
  const [loaded, setLoaded] = useState(false);
  const [sound, setSound] = useState(false);
  const [calm, setCalm] = useState(false);
  const [consent, setConsent] = useState(true);
  const [veil, setVeil] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang === "uz" ? "uz-Latn" : lang;
    const saved = localStorage.getItem("iu-lang");
    if (saved !== lang && (path === "/" || path === "")) return;
    localStorage.setItem("iu-lang", lang);
  }, [lang, path]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stored = localStorage.getItem("iu-calm") === "1" || reduce;
    setCalm(stored);
    sceneState.reduced = stored;
    setConsent(localStorage.getItem("iu-consent") === "1");
    let fonts = false;
    let scene = false;
    const bump = () => setProgress(fonts && scene ? 1 : fonts ? 0.46 : 0.2);
    document.fonts.ready.then(() => {
      fonts = true;
      bump();
    });
    const onReady = () => {
      scene = true;
      bump();
    };
    window.addEventListener("iu-ready", onReady);
    const fail = window.setTimeout(onReady, 8000);
    return () => {
      window.removeEventListener("iu-ready", onReady);
      window.clearTimeout(fail);
    };
  }, []);

  useEffect(() => {
    if (progress < 1) return;
    const id = window.setTimeout(() => setLoaded(true), 700);
    return () => window.clearTimeout(id);
  }, [progress]);

  useEffect(() => {
    setOpen(false);
    setVeil(true);
    const id = window.setTimeout(() => setVeil(false), 700);
    return () => window.clearTimeout(id);
  }, [path]);

  useEffect(() => {
    if (!sound) return;
    const ctx = new AudioContext();
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    const now = ctx.currentTime;
    master.gain.linearRampToValueAtTime(0.035, now + 0.6);
    const oscs = [110, 164.81, 246.94].map((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = i === 0 ? "sine" : "triangle";
      osc.frequency.value = freq;
      const gain = ctx.createGain();
      gain.gain.value = i === 2 ? 0.08 : 0.16;
      osc.connect(gain).connect(master);
      osc.start();
      return osc;
    });
    return () => {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.2);
      window.setTimeout(() => {
        oscs.forEach((osc) => osc.stop());
        ctx.close();
      }, 220);
    };
  }, [sound]);

  const rest = path.replace(new RegExp(`^/${lang}`), "") || "/";

  return (
    <>
      <a className="skip" href="#content">{t.skip}</a>
      <div className="cosmos" />
      <div className="grain" />
      <Universe />
      <header className="nav">
        <Link href={`/${lang}/`} className="brand">
          <span>Ксения Хлыстова</span>
          <small>{t.footer}</small>
        </Link>
        <button className="menu-btn" type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {open ? t.nav.close : t.nav.menu}
        </button>
        <nav className={open ? "open" : ""} aria-label={t.nav.menu}>
          {links.map(([href, key]) => (
            <Link key={key} href={`/${lang}${href}/`} aria-current={rest === (href || "/") || rest === `${href}/` ? "page" : undefined}>
              {t.nav[key]}
            </Link>
          ))}
        </nav>
        <div className="langs" role="group" aria-label={t.nav.language}>
          {(["ru", "en", "uz"] as Lang[]).map((code) => (
            <Link key={code} href={`/${code}${rest === "/" ? "/" : rest}`} hrefLang={code} lang={code} aria-current={code === lang ? "true" : undefined}>
              {code}
            </Link>
          ))}
        </div>
      </header>
      <main id="content">{children}</main>
      <footer className="foot">
        <span>{t.footer}</span>
        <Link href={`/${lang}/privacy/`}>{t.privacyLink}</Link>
      </footer>
      <div className="tools">
        <button type="button" aria-pressed={sound} onClick={() => setSound((v) => !v)}>
          {sound ? t.soundOn : t.soundOff}
        </button>
        <button
          type="button"
          aria-pressed={calm}
          onClick={() => {
            const next = !calm;
            setCalm(next);
            sceneState.reduced = next;
            localStorage.setItem("iu-calm", next ? "1" : "0");
          }}
        >
          {calm ? t.motionLive : t.motionStill}
        </button>
      </div>
      {consent ? null : (
        <aside className="consent">
          <p>
            {t.consent} <Link href={`/${lang}/privacy/`}>{t.privacyLink}</Link>
          </p>
          <button
            type="button"
            onClick={() => {
              localStorage.setItem("iu-consent", "1");
              setConsent(true);
            }}
          >
            {t.consentAccept}
          </button>
        </aside>
      )}
      <div className={veil ? "veil on" : "veil"} />
      <div className={loaded ? "loader done" : "loader"} style={{ ["--p" as string]: String(progress) }} role="status">
        <div className="seed">
          <i />
          <b />
        </div>
        <p>{t.loader}</p>
      </div>
    </>
  );
}
