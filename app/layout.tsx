import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { Shell } from "@/components/Shell";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["500", "600"],
  variable: "--serif",
});

const sans = Manrope({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600"],
  variable: "--sans",
});

export const metadata: Metadata = {
  title: "Ксения Хлыстова — Вселенная внутри",
  description: "Пространство психолога Ксении Хлыстовой.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://xenakhl-alt.github.io/inner-universe"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
