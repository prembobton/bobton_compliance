import { BrandMark } from "@/components/patterns/brand-mark";
import { ThemeToggle } from "@/components/patterns/theme-toggle";
import { Button } from "@/components/ui/button";
import { Globe2, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { appLink } from "@/lib/links";

const navLinks = [
  { key: "platform", href: "/#platform" },
  { key: "modules", href: "/#modules" },
  { key: "reporting", href: "/#reporting" },
  { key: "pricing", href: "/#pricing" },
  { key: "faq", href: "/#faq" },
] as const;

const footerColumns = [
  {
    key: "modules",
    links: [
      { key: "kyc", href: "/#modules" },
      { key: "transactions", href: "/#modules" },
      { key: "alerts", href: "/#modules" },
      { key: "edd", href: "/#modules" },
      { key: "str", href: "/#reporting" },
    ],
  },
  {
    key: "product",
    links: [
      { key: "integrations", href: "/#integrations" },
      { key: "pricing", href: "/#pricing" },
      { key: "faq", href: "/#faq" },
      { key: "bookDemo", href: appLink("/book-demo") },
    ],
  },
  {
    key: "account",
    links: [
      { key: "signIn", href: appLink("/sign-in") },
      { key: "signUp", href: appLink("/sign-up") },
      { key: "forgot", href: appLink("/forgot-password") },
    ],
  },
] as const;

/**
 * Public root site (bobton360.com): marketing, sign-up and the root sign-in. A customer signed in to onboarding
 * (ADR-067) sees its application's status instead of sign-in, sign-up and demo links.
 */
export async function SiteShell({ children }: { children: React.ReactNode }) {
  const t = await getTranslations("site");
  const columns = footerColumns;

  return (
    <div data-landing-scale className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/65">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            href="/"
            className="min-w-0 rounded-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <BrandMark label={t("name")} size="md" />
          </Link>
          <nav
            aria-label={t("mainNav")}
            className="hidden items-center gap-1 rounded-full border bg-card/70 p-1 shadow-xs lg:flex"
          >
            {navLinks.map(({ key, href }) => (
              <Link
                key={key}
                href={href}
                className="rounded-full px-4 py-1.5 text-sm font-medium text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
              >
                {t(`nav.${key}`)}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <ThemeToggle labels={{ light: t("themeLight"), dark: t("themeDark") }} />
            {(
              <>
                <Button variant="ghost" className="hidden rounded-full sm:inline-flex" asChild>
                  <Link replace href={appLink("/sign-in")}>
                    {t("signIn")}
                  </Link>
                </Button>
                <Button className="rounded-full px-5" asChild>
                  <Link href={appLink("/book-demo")}>{t("bookDemo")}</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="relative overflow-hidden border-t bg-card">
        <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
          <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
            <div className="max-w-xs space-y-4">
              <BrandMark label={t("name")} />
              <p className="text-sm leading-relaxed text-muted-foreground">{t("footerTagline")}</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Globe2 className="size-4 text-primary" aria-hidden />
                  {t("residency")}
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="size-4 text-success" aria-hidden />
                  {t("madeFor")}
                </li>
              </ul>
            </div>
            {columns.map((column) => (
              <nav key={column.key} aria-label={t(`footerColumns.${column.key}`)}>
                <h2 className="text-sm font-semibold text-heading">
                  {t(`footerColumns.${column.key}`)}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.key}>
                      <Link
                        href={link.href}
                        className="rounded-sm text-sm text-muted-foreground transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                      >
                        {t(`footerLinks.${link.key}`)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t py-6 text-xs text-muted-foreground">
            <span>{t("copyright", { year: new Date().getUTCFullYear() })}</span>
            <span>{t("footer")}</span>
          </div>
        </div>
        {/* Oversized wordmark that fades into the page edge, as a quiet sign-off. */}
        <div
          aria-hidden
          className="pointer-events-none -mb-[0.22em] text-center text-[clamp(4rem,17vw,15rem)] leading-none font-bold tracking-tighter text-transparent select-none [background-clip:text] [-webkit-background-clip:text] [background-image:linear-gradient(to_bottom,var(--border),transparent_85%)]"
        >
          {t("name")}
        </div>
      </footer>
    </div>
  );
}
