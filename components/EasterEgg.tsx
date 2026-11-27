"use client";

import { Caveat } from "next/font/google";
import { useEffect, useState } from "react";

const hand = Caveat({ subsets: ["latin"], weight: "500" });
const SECRET = "aSBsdiB1IChjKSBsZWNtZWRlYQ==";

export function EasterEgg({ closeLabel }: { closeLabel: string }) {
  const [phase, setPhase] = useState<"hidden" | "bloom" | "card">("hidden");
  const [line, setLine] = useState("");

  useEffect(() => {
    if (phase === "hidden") return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPhase("hidden");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase]);

  function open() {
    setLine(atob(SECRET));
    setPhase("bloom");
    window.setTimeout(() => setPhase("card"), 900);
  }

  return (
    <div className={phase === "hidden" ? "botanical" : "botanical found"}>
      <svg viewBox="0 0 360 460" role="img" aria-label="">
        <path d="M40 430 C 90 300, 40 220, 120 160" />
        <path d="M300 440 C 240 320, 310 210, 220 150" />
        <path d="M180 450 C 170 300, 210 230, 180 120" />
        <circle cx="92" cy="168" r="16" />
        <circle cx="214" cy="156" r="18" />
        <circle cx="150" cy="250" r="12" />
      </svg>
      <button className="secret-flower" type="button" aria-label="flower" onClick={open}>
        <i />
      </button>
      {phase !== "hidden" ? (
        <div className="hearts" aria-hidden="true">
          {Array.from({ length: 14 }, (_, i) => <span key={i} style={{ ["--i" as string]: String(i) }} />)}
        </div>
      ) : null}
      {phase === "card" ? (
        <div className="valentine" role="dialog" aria-modal="true">
          <p className={hand.className}>{line}</p>
          <button type="button" onClick={() => setPhase("hidden")}>{closeLabel}</button>
        </div>
      ) : null}
    </div>
  );
}
