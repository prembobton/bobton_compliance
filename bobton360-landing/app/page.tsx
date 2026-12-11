import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BellRing,
  Building2,
  CheckCircle2,
  Clock3,
  CreditCard,
  FileSearch,
  FileText,
  Fingerprint,
  Gauge,
  Globe2,
  Landmark,
  Link2,
  Network,
  Radar,
  Scale,
  ScrollText,
  Send,
  ShieldCheck,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { HeroPreview } from "@/features/landing/hero-preview";
import { BookDemoSection } from "@/features/landing/book-demo-section";
import { IndustriesServed } from "@/features/landing/industries-served";
import { AlertsVisual, KycVisual, TransactionsVisual } from "@/features/landing/module-visuals";
import { PlatformSolutions } from "@/features/landing/platform-solutions";
import { Pricing } from "@/features/landing/pricing-section";
import { Eyebrow, Glow, SectionIntro } from "@/features/landing/section-intro";
import { FaqSection } from "@/features/landing/faq-section";
import { appLink } from "@/lib/links";

const stats = [
  { key: "onboarding", icon: UserCheck },
  { key: "monitoring", icon: Activity },
  { key: "audit", icon: ShieldCheck },
] as const;

const whyCards = [
  { key: "screening", icon: Radar },
  { key: "risk", icon: Gauge },
  { key: "audit", icon: ScrollText },
] as const;

const integrations = [
  { key: "core", icon: Landmark },
  { key: "uaepass", icon: Fingerprint },
  { key: "goaml", icon: Send },
  { key: "watchlists", icon: FileSearch },
  { key: "payments", icon: CreditCard },
  { key: "openfinance", icon: Network },
  { key: "swift", icon: Globe2 },
  { key: "registry", icon: Building2 },
] as const;

const reportingPoints = ["draft", "fourEyes", "xml", "freeze"] as const;
const reportingMetrics = ["types", "time", "retention"] as const;
const regulatoryChips = ["cbuae", "fiu", "fatf", "ltl", "pdpl"] as const;

/** Sample submissions shown on the reporting card. */
const submissions = [
  { ref: "STR-2026-0412", type: "STR", status: "submitted" },
  { ref: "FFR-2026-0087", type: "FFR", status: "approved" },
  { ref: "SAR-2026-0153", type: "SAR", status: "draft" },
] as const;

/**
 * The marketing page. A customer that already signed up and is onboarding (ADR-067) sees where its application
 * stands, and the way back to it, in place of every sign-up, free-trial and demo button.
 */
export default async function LandingPage() {
  const t = await getTranslations("landing");
  const signUp = true;

  return (
    <div data-landing-wide className="overflow-x-clip">
      {/* ───────────── Hero ───────────── */}
      <section className="relative isolate">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)] opacity-60 [background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:3.5rem_3.5rem]"
        />
        <Glow className="-top-40 left-1/2 h-[30rem] w-[56rem] -translate-x-1/2" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 pt-14 pb-20 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:pt-20 lg:pb-28">
          <div>
            <Eyebrow>{t("eyebrow")}</Eyebrow>
            <h1 className="mt-5 text-4xl leading-[1.08] font-semibold tracking-tight text-balance text-heading sm:text-5xl lg:text-[3.5rem]">
              {t("title")}{" "}
              <span className="bg-[linear-gradient(90deg,var(--primary),#38bdf8)] bg-clip-text text-transparent">
                {t("titleAccent")}
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
              {t("subtitle")}
            </p>
            {(
              <>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button
                    size="lg"
                    className="h-11 rounded-full px-6 shadow-lg shadow-primary/25"
                    asChild
                  >
                    <Link href={appLink("/sign-up")}>
                      {t("primary")}
                      <ArrowRight aria-hidden />
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" className="h-11 rounded-full px-6" asChild>
                    <Link href={appLink("/book-demo")}>{t("bookDemo")}</Link>
                  </Button>
                </div>
                <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                  <ShieldCheck className="size-4 text-success" aria-hidden />
                  {t("trust")}
                </p>
              </>
            )}
          </div>
          <HeroPreview />
        </div>
      </section>

      {/* ───────────── Stats strip ───────────── */}
      <section aria-label={t("stats.lead")} className="border-y bg-card/60">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_2fr]">
          <p className="max-w-xs text-xl leading-snug font-medium text-heading">
            {t("stats.lead")}
          </p>
          <dl className="grid gap-6 sm:grid-cols-3">
            {stats.map(({ key, icon: Icon }) => (
              // One <dt>/<dd> group per figure (the only children a <dl> group may have); the value is shown
              // above its label, and the decorative icon sits in the label.
              <div
                key={key}
                className="relative flex min-h-11 flex-col-reverse justify-center ps-15"
              >
                <dt className="text-sm text-muted-foreground">
                  <span
                    aria-hidden
                    className="absolute top-1/2 start-0 grid size-11 -translate-y-1/2 place-items-center rounded-2xl bg-accent text-primary"
                  >
                    <Icon className="size-5" />
                  </span>
                  {t(`stats.${key}.label`)}
                </dt>
                <dd className="text-3xl font-semibold tracking-tight text-heading tabular-nums">
                  {t(`stats.${key}.value`)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ───────────── Why ───────────── */}
      <section
        id="platform"
        aria-labelledby="why-title"
        className="mx-auto max-w-7xl scroll-mt-20 px-4 py-24 sm:px-6"
      >
        <SectionIntro
          id="why-title"
          eyebrow={t("why.eyebrow")}
          title={t("why.title")}
          subtitle={t("why.subtitle")}
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {whyCards.map(({ key, icon: Icon }) => (
            <article
              key={key}
              className="group relative overflow-hidden rounded-3xl border bg-card p-7 text-center shadow-xs transition-[border-color,box-shadow] hover:border-primary/30 hover:shadow-lg"
            >
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-accent to-transparent opacity-0 transition-opacity group-hover:opacity-100"
              />
              <span
                aria-hidden
                className="relative mx-auto grid size-14 place-items-center rounded-2xl border bg-surface-raised text-primary shadow-xs"
              >
                <Icon className="size-6" />
              </span>
              <h3 className="relative mt-6 text-lg font-semibold text-heading">
                {t(`why.${key}.title`)}
              </h3>
              <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                {t(`why.${key}.body`)}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* ───────────── Platform solutions ───────────── */}
      <PlatformSolutions signUp={signUp} />

      {/* ───────────── Modules (bento) ───────────── */}
      <section
        id="modules"
        aria-labelledby="modules-title"
        className="relative isolate scroll-mt-20 bg-surface-raised/60 py-24"
      >
        <Glow className="top-1/3 -start-40 h-80 w-80" />
        <Glow className="end-0 bottom-20 h-72 w-72" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionIntro
            id="modules-title"
            eyebrow={t("modules.eyebrow")}
            title={t("modules.title")}
            subtitle={t("modules.subtitle")}
          />

          <div className="mt-12 grid gap-5 lg:grid-cols-6">
            <ModuleCard
              className="lg:col-span-3"
              icon={UserCheck}
              title={t("modules.kyc.title")}
              body={t("modules.kyc.body")}
            >
              <KycVisual />
            </ModuleCard>
            <ModuleCard
              className="lg:col-span-3"
              icon={Activity}
              title={t("modules.transactions.title")}
              body={t("modules.transactions.body")}
            >
              <TransactionsVisual />
            </ModuleCard>
            <ModuleCard
              className="lg:col-span-2"
              icon={BellRing}
              title={t("modules.alerts.title")}
              body={t("modules.alerts.body")}
            >
              <AlertsVisual />
            </ModuleCard>
            <ModuleCard
              className="lg:col-span-2"
              icon={Scale}
              title={t("modules.edd.title")}
              body={t("modules.edd.body")}
            >
              <ul className="space-y-2">
                {[
                  { key: "wealth" as const, done: true },
                  { key: "funds" as const, done: true },
                  { key: "approval" as const, done: false },
                ].map((item) => (
                  <li
                    key={item.key}
                    className="flex items-center gap-2.5 rounded-xl border bg-card px-3 py-2 text-sm"
                  >
                    {item.done ? (
                      <CheckCircle2 className="size-4 text-success" aria-hidden />
                    ) : (
                      <Clock3 className="size-4 text-warning" aria-hidden />
                    )}
                    <span className="text-foreground">{t(`modules.edd.items.${item.key}`)}</span>
                  </li>
                ))}
              </ul>
            </ModuleCard>
            <ModuleCard
              className="lg:col-span-2"
              icon={FileText}
              title={t("modules.str.title")}
              body={t("modules.str.body")}
            >
              <div className="flex flex-wrap gap-2">
                {["STR", "SAR", "FFR", "PNMR", "HRC"].map((type) => (
                  <span
                    key={type}
                    className="rounded-lg border bg-card px-2.5 py-1 font-mono text-xs font-medium text-foreground"
                  >
                    {type}
                  </span>
                ))}
              </div>
            </ModuleCard>

            {/* Integrations — wide card */}
            <article
              id="integrations"
              className="relative scroll-mt-24 overflow-hidden rounded-3xl border bg-card p-6 shadow-xs sm:p-8 lg:col-span-6"
            >
              <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:items-center">
                <div>
                  <span
                    aria-hidden
                    className="grid size-11 place-items-center rounded-2xl bg-accent text-primary"
                  >
                    <Link2 className="size-5" />
                  </span>
                  <h3 className="mt-5 text-2xl font-semibold tracking-tight text-heading">
                    {t("modules.integrations.title")}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {t("modules.integrations.body")}
                  </p>
                  {signUp && (
                    <Button variant="outline" className="mt-6 rounded-full" asChild>
                      <Link href={appLink("/sign-up")}>
                        {t("modules.integrations.cta")}
                        <ArrowUpRight aria-hidden />
                      </Link>
                    </Button>
                  )}
                </div>
                <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {integrations.map(({ key, icon: Icon }) => (
                    <li
                      key={key}
                      className="flex flex-col gap-3 rounded-2xl border bg-surface-raised p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span
                          aria-hidden
                          className="grid size-9 place-items-center rounded-xl bg-card text-primary shadow-xs"
                        >
                          <Icon className="size-4" />
                        </span>
                        <span className="inline-flex items-center gap-1 text-[0.6875rem] font-medium text-success-strong">
                          <span aria-hidden className="size-1.5 rounded-full bg-success" />
                          {t("modules.integrations.connected")}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {t(`modules.integrations.items.${key}.name`)}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {t(`modules.integrations.items.${key}.meta`)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ───────────── Reporting ───────────── */}
      <section
        id="reporting"
        aria-labelledby="reporting-title"
        className="mx-auto grid max-w-7xl scroll-mt-20 items-center gap-14 px-4 py-24 sm:px-6 lg:grid-cols-2"
      >
        <div>
          <Eyebrow>{t("reporting.eyebrow")}</Eyebrow>
          <h2
            id="reporting-title"
            className="mt-4 text-3xl leading-tight font-semibold tracking-tight text-balance text-heading sm:text-4xl"
          >
            {t("reporting.title")}
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
            {t("reporting.body")}
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {reportingPoints.map((point) => (
              <li key={point} className="flex items-center gap-2.5 text-sm text-foreground">
                <span
                  aria-hidden
                  className="grid size-5 place-items-center rounded-full bg-primary text-primary-foreground"
                >
                  <CheckCircle2 className="size-3.5" />
                </span>
                {t(`reporting.points.${point}`)}
              </li>
            ))}
          </ul>
          {signUp && (
            <Button size="lg" className="mt-8 h-11 rounded-full px-6" asChild>
              <Link href={appLink("/sign-up")}>
                {t("reporting.cta")}
                <ArrowRight aria-hidden />
              </Link>
            </Button>
          )}
          <dl className="mt-10 grid grid-cols-3 gap-3">
            {reportingMetrics.map((metric) => (
              <div key={metric} className="rounded-2xl border bg-card p-4 shadow-xs">
                <dd className="text-xl font-semibold tracking-tight text-heading sm:text-2xl">
                  {t(`reporting.metrics.${metric}.value`)}
                </dd>
                <dt className="mt-1 text-xs text-muted-foreground">
                  {t(`reporting.metrics.${metric}.label`)}
                </dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative isolate">
          <Glow className="inset-10 h-auto w-auto" />
          <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(150deg,#0b1f3a_0%,#13305c_55%,#1d4ed8_120%)] p-6 text-white shadow-2xl shadow-navy/25 sm:p-8">
            <div
              aria-hidden
              className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)] opacity-25 [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:18px_18px]"
            />
            <div className="relative">
              <p className="text-sm text-white/70">{t("reporting.card.label")}</p>
              <div className="mt-1 flex items-end gap-3">
                <span className="text-5xl font-semibold tracking-tight tabular-nums">
                  {t("reporting.card.value")}
                </span>
                <span className="mb-1.5 rounded-full bg-emerald-400/15 px-2 py-0.5 text-xs font-medium text-emerald-300">
                  {t("reporting.card.delta")}
                </span>
              </div>
              <p className="mt-8 text-xs font-semibold tracking-wide text-white/60 uppercase">
                {t("reporting.card.recent")}
              </p>
              <ul className="mt-3 space-y-2.5">
                {submissions.map((s) => (
                  <li
                    key={s.ref}
                    className="flex items-center gap-3 rounded-2xl bg-white/[0.07] p-3 ring-1 ring-white/10 backdrop-blur"
                  >
                    <span className="grid size-10 place-items-center rounded-xl bg-white/10 font-mono text-xs font-semibold">
                      {s.type}
                    </span>
                    <span className="min-w-0 flex-1 font-mono text-sm">{s.ref}</span>
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 text-xs font-medium",
                        s.status === "submitted" && "bg-emerald-400/15 text-emerald-300",
                        s.status === "approved" && "bg-sky-400/15 text-sky-300",
                        s.status === "draft" && "bg-white/10 text-white/75",
                      )}
                    >
                      {t(`reporting.card.${s.status}`)}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 flex items-center gap-2 border-t border-white/10 pt-5 text-xs text-white/70">
                <ShieldCheck className="size-4 text-emerald-300" aria-hidden />
                {t("reporting.card.footer")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Regulatory alignment ───────────── */}
      <section
        aria-labelledby="regulatory-title"
        className="relative isolate border-y bg-card/60 py-20"
      >
        <Glow className="top-0 left-1/2 h-64 w-[40rem] -translate-x-1/2" />
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <Eyebrow>{t("regulatory.eyebrow")}</Eyebrow>
          <p
            id="regulatory-title"
            className="mt-6 text-2xl leading-snug font-medium tracking-tight text-balance text-heading sm:text-3xl"
          >
            <span aria-hidden className="me-1 text-5xl leading-none text-primary">
              “
            </span>
            {t("regulatory.quote")}
          </p>
          <p className="mt-8 text-sm text-muted-foreground">{t("regulatory.caption")}</p>
          <ul className="mt-4 flex flex-wrap justify-center gap-2.5">
            {regulatoryChips.map((chip) => (
              <li
                key={chip}
                className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-xs"
              >
                <Landmark className="size-4 text-primary" aria-hidden />
                {t(`regulatory.chips.${chip}`)}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Industries served ───────────── */}
      <IndustriesServed signUp={signUp} />

      {/* ───────────── Pricing ───────────── */}
      <section
        id="pricing"
        aria-labelledby="pricing-title"
        className="relative isolate mx-auto max-w-7xl scroll-mt-20 px-4 py-24 sm:px-6"
      >
        <Glow className="top-1/2 left-1/2 h-96 w-[48rem] -translate-x-1/2 -translate-y-1/2 opacity-60" />
        <SectionIntro
          id="pricing-title"
          eyebrow={t("pricing.eyebrow")}
          title={t("pricing.title")}
          subtitle={t("pricing.subtitle")}
        />
        <Pricing signUp={signUp} />
      </section>

      {/* ───────────── Book a demo ───────────── */}
      {signUp && <BookDemoSection />}

      {/* ───────────── FAQ (managed from the admin app, ADR-126) ───────────── */}
      <FaqSection signUp={signUp} />

      {/* ───────────── Final CTA ───────────── */}
      <section aria-labelledby="cta-title" className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-navy px-6 py-14 text-navy-foreground sm:px-12 sm:py-16">
          <div
            aria-hidden
            className="absolute -top-24 -end-24 -z-10 size-96 rounded-full bg-primary/40 blur-3xl"
          />
          <div
            aria-hidden
            className="absolute -bottom-32 start-10 -z-10 size-80 rounded-full bg-sky-400/20 blur-3xl"
          />
          {(
            <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/80 ring-1 ring-white/15">
                  <span aria-hidden className="size-1.5 rounded-full bg-sky-300" />
                  {t("cta.eyebrow")}
                </span>
                <h2
                  id="cta-title"
                  className="mt-4 text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl"
                >
                  {t("cta.title")} <span className="text-sky-300">{t("cta.titleAccent")}</span>
                </h2>
                <p className="mt-3 max-w-lg text-white/75">{t("cta.body")}</p>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <Button
                  size="lg"
                  className="h-11 rounded-full bg-white px-6 text-[var(--palette-navy)] hover:bg-white/90"
                  asChild
                >
                  <Link href={appLink("/sign-up")}>
                    {t("cta.primary")}
                    <ArrowRight aria-hidden />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="ghost"
                  className="h-11 rounded-full px-6 text-white ring-1 ring-white/25 hover:bg-white/10 hover:text-white"
                  asChild
                >
                  <Link href={appLink("/book-demo")}>{t("cta.bookDemo")}</Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function ModuleCard({
  icon: Icon,
  title,
  body,
  className,
  children,
}: {
  icon: LucideIcon;
  title: string;
  body: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <article
      className={cn(
        "group flex flex-col gap-6 overflow-hidden rounded-3xl border bg-card/80 p-6 shadow-xs backdrop-blur transition-[border-color,box-shadow] hover:border-primary/30 hover:shadow-lg sm:p-7",
        className,
      )}
    >
      <div>
        <span
          aria-hidden
          className="grid size-11 place-items-center rounded-2xl bg-accent text-primary"
        >
          <Icon className="size-5" />
        </span>
        <h3 className="mt-5 text-xl font-semibold tracking-tight text-heading">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
      </div>
      <div className="mt-auto rounded-2xl bg-surface-raised p-4">{children}</div>
    </article>
  );
}
