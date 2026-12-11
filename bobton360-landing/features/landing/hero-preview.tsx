import { cn } from "@/lib/utils";
import {
  BadgeCheck,
  CircleCheck,
  FileCheck2,
  ScanFace,
  ShieldAlert,
  TriangleAlert,
  UserRoundSearch,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { RiskDonut } from "@/components/charts";

/**
 * Decorative product collage for the hero: an overview card with the portfolio risk score, a live-alert list and
 * two floating confirmations. It illustrates the product, so it is one labelled figure for assistive technology.
 */
export async function HeroPreview() {
  const t = await getTranslations("landing.preview");

  const alerts = [
    {
      title: t("alert1"),
      meta: t("alert1Meta"),
      status: t("high"),
      icon: TriangleAlert,
      tone: "border-destructive/35 bg-destructive-soft [&>svg]:text-destructive",
    },
    {
      title: t("alert2"),
      meta: t("alert2Meta"),
      status: t("review"),
      icon: UserRoundSearch,
      tone: "border-warning/45 bg-warning-soft [&>svg]:text-warning",
    },
    {
      title: t("alert3"),
      meta: t("alert3Meta"),
      status: t("cleared"),
      icon: CircleCheck,
      tone: "border-success/30 bg-success-soft text-success-strong [&>svg]:text-success-strong",
    },
  ];

  return (
    <figure aria-label={t("label")} className="relative mx-auto w-full max-w-xl lg:max-w-none">
      <div className="grid gap-4 sm:grid-cols-[1fr_1.1fr]">
        {/* Overview */}
        <div className="rounded-2xl border bg-card/90 p-5 shadow-xl shadow-navy/5 backdrop-blur sm:mt-10 dark:shadow-black/30">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-heading">{t("overview")}</span>
            <span className="rounded-full bg-muted px-2 py-0.5 text-[0.6875rem] text-foreground">
              {t("today")}
            </span>
          </div>
          <RiskDonut value={82} className="mx-auto mt-4 size-36" label={t("riskScore")} />
          <p className="mt-2 text-center text-xs font-medium text-success-strong">
            {t("riskLevel")}
          </p>
          <dl className="mt-4 grid grid-cols-2 gap-2 text-center">
            <div className="rounded-xl bg-surface-raised p-2.5">
              <dt className="text-[0.6875rem] text-muted-foreground">{t("screened")}</dt>
              <dd className="text-lg font-semibold text-foreground tabular-nums">1,284</dd>
            </div>
            <div className="rounded-xl bg-surface-raised p-2.5">
              <dt className="text-[0.6875rem] text-muted-foreground">{t("pending")}</dt>
              <dd className="text-lg font-semibold text-foreground tabular-nums">37</dd>
            </div>
          </dl>
        </div>

        {/* Live alerts */}
        <div className="space-y-4">
          <div className="rounded-2xl border bg-card/90 p-5 shadow-xl shadow-navy/5 backdrop-blur dark:shadow-black/30">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-semibold text-heading">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-destructive/60 motion-reduce:hidden" />
                  <span className="relative inline-flex size-2 rounded-full bg-destructive" />
                </span>
                {t("alerts")}
              </span>
              <span className="text-xs font-medium text-primary">{t("viewAll")}</span>
            </div>
            <ul className="mt-4 space-y-3">
              {alerts.map(({ title, meta, status, icon: Icon, tone }) => (
                <li key={title} className="flex items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-surface-raised">
                    <Icon className="size-4 text-muted-foreground" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-foreground">
                      {title}
                    </span>
                    <span className="block truncate text-xs text-muted-foreground">{meta}</span>
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[0.6875rem] font-medium",
                      tone,
                    )}
                  >
                    {status}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border bg-card/90 p-4 shadow-xl shadow-navy/5 backdrop-blur dark:shadow-black/30">
            <div className="flex items-center gap-2 text-sm font-semibold text-heading">
              <BadgeCheck className="size-4 text-success" aria-hidden />
              {t("verified")}
            </div>
            <ul className="mt-3 flex flex-wrap gap-2">
              {[
                { label: t("emiratesId"), icon: BadgeCheck },
                { label: t("tradeLicence"), icon: FileCheck2 },
                { label: t("liveness"), icon: ScanFace },
              ].map(({ label, icon: Icon }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-success/30 bg-success-soft px-2.5 py-1 text-xs font-medium text-success-strong"
                >
                  <Icon className="size-3.5" aria-hidden />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          {/* STR confirmation */}
          <div className="flex items-center gap-3 rounded-2xl border bg-navy p-3.5 pe-5 text-navy-foreground shadow-2xl shadow-navy/20">
            <span className="grid size-9 place-items-center rounded-xl bg-white/10">
              <ShieldAlert className="size-4" aria-hidden />
            </span>
            <span>
              <span className="block text-sm font-semibold">{t("strTitle")}</span>
              <span className="block text-xs text-white/70">{t("strMeta")}</span>
            </span>
          </div>
        </div>
      </div>
    </figure>
  );
}
