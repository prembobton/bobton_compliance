import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { IBM_Plex_Sans_Arabic, Urbanist } from "next/font/google";
import { getTranslations } from "next-intl/server";
import { ThemeProvider } from "@/components/patterns/theme-toggle";
import { themeInitScript } from "@/lib/theme";
import { SiteShell } from "./site-shell";
import "./globals.css";

// Urbanist, self-hosted by next/font at build time. Exposed as --font-urbanist, first in --font-sans.
const latinFont = Urbanist({
  subsets: ["latin", "latin-ext"],
  variable: "--font-urbanist",
  display: "swap",
});

// Arabic glyphs (Urbanist has none); part of --font-sans. Fetched only for pages with Arabic text (unicode-range).
const arabicFont = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  preload: false,
});

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("meta");
  return {
    title: { default: t("title"), template: t("titleTemplate") },
    description: t("description"),
    icons: { icon: { url: "/brand/bobton-mark.svg", type: "image/svg+xml" } },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${latinFont.variable} ${arabicFont.variable}`} suppressHydrationWarning>
      <head>
        {/* Applies a stored dark-theme choice before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-dvh antialiased" suppressHydrationWarning>
        <NextIntlClientProvider>
          <ThemeProvider>
            <SiteShell>{children}</SiteShell>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
