"use client";

import { Button } from "@/components/ui/button";
import { dirhams } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Check, Sparkles } from "lucide-react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { appLink } from "@/lib/links";

type PlanKey = "essentials" | "professional" | "enterprise";

/** Monthly list prices in AED (excl. VAT); annual billing takes 15% off. `null` = quoted per customer. */
const plans: { key: PlanKey; monthly: number | null; featured?: boolean }[] = [
  { key: "essentials", monthly: 2900 },
  { key: "professional", monthly: 7900, featured: true },
  { key: "enterprise", monthly: null },
];
const ANNUAL_DISCOUNT = 0.15;
const featureKeys = ["a", "b", "c", "d", "e"] as const;

/** `signUp` false leaves out the plans' sign-up buttons (a visitor already onboarding). */
export function PricingPlans({ signUp = true }: { signUp?: boolean } = {}) {
  const t = useTranslations("landing.pricing");
  const [annual, setAnnual] = useState(true);

  return (
    <>
      <div
        role="radiogroup"
        aria-label={t("billing")}
        className="mx-auto mt-8 flex w-fit items-center gap-1 rounded-full border bg-card p-1 shadow-xs"
      >
        {[
          { value: false, label: t("monthly") },
          { value: true, label: t("annual") },
        ].map((option) => (
          <button
            key={option.label}
            type="button"
            role="radio"
            aria-checked={annual === option.value}
            onClick={() => setAnnual(option.value)}
            className={cn(
              "flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
              annual === option.value
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {option.label}
            {option.value && (
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[0.6875rem] font-semibold",
                  annual ? "bg-white/20 text-white" : "bg-success-soft text-success-strong",
                )}
              >
                {t("save", { percent: Math.round(ANNUAL_DISCOUNT * 100) })}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {plans.map(({ key, monthly, featured }) => {
          const price =
            monthly === null ? null : annual ? monthly * (1 - ANNUAL_DISCOUNT) : monthly;
          return (
            <article
              key={key}
              aria-labelledby={`plan-${key}`}
              className={cn(
                "relative flex flex-col rounded-3xl border p-6 shadow-xs sm:p-7",
                featured
                  ? "border-transparent bg-navy text-navy-foreground shadow-2xl shadow-primary/20 ring-1 ring-primary/40 dark:bg-[linear-gradient(160deg,#1d4ed8_0%,#132a4d_70%)]"
                  : "bg-card",
              )}
            >
              {featured && (
                <span className="absolute -top-3 end-6 inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-md">
                  <Sparkles className="size-3" aria-hidden />
                  {t("popular")}
                </span>
              )}
              <h3
                id={`plan-${key}`}
                className={cn("text-lg font-semibold", featured ? "text-white" : "text-heading")}
              >
                {t(`plans.${key}.name`)}
              </h3>
              <p
                className={cn("mt-1 text-sm", featured ? "text-white/75" : "text-muted-foreground")}
              >
                {t(`plans.${key}.for`)}
              </p>
              <div className="mt-6 flex items-baseline gap-1.5">
                {price === null ? (
                  <span className="text-4xl font-semibold tracking-tight">{t("custom")}</span>
                ) : (
                  <Price value={price} featured={!!featured} />
                )}
              </div>
              <p
                className={cn("mt-1 text-xs", featured ? "text-white/70" : "text-muted-foreground")}
              >
                {price === null ? t("customNote") : annual ? t("billedAnnually") : t("perMonth")}
              </p>
              {signUp && (
                <Button
                  asChild
                  size="lg"
                  variant={featured ? "secondary" : "outline"}
                  className={cn(
                    "mt-6 w-full rounded-full",
                    featured && "bg-white text-[var(--palette-navy)] hover:bg-white/90",
                  )}
                >
                  <Link href={appLink("/sign-up")}>
                    {key === "enterprise" ? t("ctaEnterprise") : t("cta")}
                  </Link>
                </Button>
              )}
              <div
                className={cn("mt-7 border-t pt-6", featured ? "border-white/15" : "border-border")}
              >
                <p
                  className={cn(
                    "text-xs font-semibold tracking-wide uppercase",
                    featured ? "text-white/70" : "text-muted-foreground",
                  )}
                >
                  {t("includes")}
                </p>
                <ul className="mt-4 space-y-3">
                  {featureKeys.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm">
                      <span
                        aria-hidden
                        className={cn(
                          "mt-0.5 grid size-4 shrink-0 place-items-center rounded-full",
                          featured
                            ? "bg-white/15 text-white"
                            : "bg-success-soft text-success-strong",
                        )}
                      >
                        <Check className="size-3" />
                      </span>
                      <span className={featured ? "text-white/90" : "text-foreground"}>
                        {t(`plans.${key}.features.${feature}`)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
      <p className="mt-6 text-center text-xs text-muted-foreground">{t("note")}</p>
    </>
  );
}

/** "AED 7,900" (Arabic: "7,900 د.إ."): the currency small and muted, on the side the language puts it. */
function Price({ value, featured }: { value: number; featured: boolean }) {
  const { currency, amount, currencyFirst } = dirhams(value, useLocale());
  const symbol = (
    <span
      className={cn("text-sm font-semibold", featured ? "text-white/75" : "text-muted-foreground")}
    >
      {currency}
    </span>
  );
  return (
    <>
      {currencyFirst && symbol}
      <span className="text-4xl font-semibold tracking-tight tabular-nums">{amount}</span>
      {!currencyFirst && symbol}
    </>
  );
}
