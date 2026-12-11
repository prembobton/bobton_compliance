import {
  ArrowRight,
  Briefcase,
  Building2,
  Calculator,
  Gem,
  Scale,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { SectionIntro } from "./section-intro";
import { appLink } from "@/lib/links";

/**
 * Sectors served. `sector` is the UAE supervisory category: the first five are Designated Non-Financial Businesses
 * and Professions (DNFBPs); insurers are financial institutions.
 */
const industries = [
  { key: "realEstate", icon: Building2, sector: "dnfbp" },
  { key: "gold", icon: Gem, sector: "dnfbp" },
  { key: "csp", icon: Briefcase, sector: "dnfbp" },
  { key: "law", icon: Scale, sector: "dnfbp" },
  { key: "audit", icon: Calculator, sector: "dnfbp" },
  { key: "insurance", icon: ShieldCheck, sector: "financial" },
] as const satisfies readonly {
  key: string;
  icon: LucideIcon;
  sector: "dnfbp" | "financial";
}[];

/** `signUp` false leaves out the closing sign-up invitation (a visitor already onboarding). */
export async function IndustriesServed({ signUp = true }: { signUp?: boolean } = {}) {
  const t = await getTranslations("landing.industries");

  return (
    <section
      id="industries"
      aria-labelledby="industries-title"
      className="scroll-mt-20 bg-surface-raised/60 py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionIntro
          id="industries-title"
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map(({ key, icon: Icon, sector }, index) => (
            <li
              key={key}
              className="group relative flex flex-col overflow-hidden rounded-3xl border bg-card p-6 shadow-xs transition-[border-color,box-shadow] hover:border-primary/30 hover:shadow-lg sm:p-7"
            >
              {/* Large faint ordinal in the corner (decorative). */}
              <span
                aria-hidden
                className="pointer-events-none absolute -top-3 end-4 text-7xl font-bold tracking-tighter text-muted/80 transition-colors select-none group-hover:text-accent"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="relative flex items-start justify-between gap-3">
                <span
                  aria-hidden
                  className="grid size-12 place-items-center rounded-2xl bg-navy text-navy-foreground shadow-sm transition-colors group-hover:bg-primary group-hover:text-primary-foreground"
                >
                  <Icon className="size-5" />
                </span>
              </div>
              <h3 className="relative mt-6 text-lg font-semibold text-heading">
                {t(`items.${key}.title`)}
              </h3>
              <p className="relative mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {t(`items.${key}.body`)}
              </p>
              <div className="relative mt-6 border-t pt-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border bg-surface-raised px-2.5 py-1 text-xs font-medium text-foreground">
                  <span
                    aria-hidden
                    className={
                      sector === "dnfbp"
                        ? "size-1.5 rounded-full bg-primary"
                        : "size-1.5 rounded-full bg-success"
                    }
                  />
                  {t(`sectors.${sector}`)}
                </span>
              </div>
            </li>
          ))}
        </ul>

        {signUp && (
          <p className="mt-8 text-center text-sm text-muted-foreground">
            {t("cta")}{" "}
            <Link
              href={appLink("/sign-up")}
              className="inline-flex items-center gap-1 rounded-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {t("ctaLink")}
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}
