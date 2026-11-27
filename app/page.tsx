"use client";

import { useEffect } from "react";

export default function Index() {
  useEffect(() => {
    const saved = localStorage.getItem("iu-lang");
    const lang = saved === "en" || saved === "uz" ? saved : "ru";
    const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
    window.location.replace(`${base}/${lang}/`);
  }, []);
  return <p className="lead"><a href="ru/">Русская версия</a></p>;
}
