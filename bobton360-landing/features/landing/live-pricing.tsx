"use client";

import type {
  BillingFrequency,
  CustomerAgreements,
  SitePackage,
  SitePackageMarket,
  SitePackages,
} from "@/lib/contracts";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  CirclePlus,
  FileSignature,
  Gift,
  HardDrive,
  Headset,
  Infinity as InfinityIcon,
  ListChecks,
  Plus,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { useFormatter, useTranslations } from "next-intl";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { appLink } from "@/lib/links";

const FREQUENCIES: BillingFrequency[] = ["Monthly", "Quarterly", "Annually"];
const MONTHS: Record<BillingFrequency, number> = { Monthly: 1, Quarterly: 3, Annually: 12 };
const enterpriseFeatures = ["a", "b", "c", "d", "e"] as const;
/** How many features a compact card lists before "Show more". */
const FEATURE_PREVIEW = 5;

/** What paying for `frequency` saves over paying monthly in one market, 0–1; 0 when either price is missing. */
function saving(pkg: SitePackage, countryId: string, frequency: BillingFrequency) {
  if (frequency === "Monthly") return 0;
  const monthly = pkg.prices.find((x) => x.countryId === countryId && x.frequency === "Monthly");
  const longer = pkg.prices.find((x) => x.countryId === countryId && x.frequency === frequency);
  if (!monthly || !longer || monthly.amount <= 0) return 0;
  return Math.max(0, 1 - longer.amount / (monthly.amount * MONTHS[frequency]));
}

/** A price in its currency: whole amounts without decimals ("AED 499"), others with two. */
function useMoney() {
  const format = useFormatter();
  return (amount: number, currency: string) => {
    const whole = Number.isInteger(amount);
    try {
      return format.number(amount, {
        style: "currency",
        currency,
        minimumFractionDigits: whole ? 0 : 2,
        maximumFractionDigits: whole ? 0 : 2,
      });
    } catch {
      return `${currency} ${amount}`;
    }
  };
}

/**
 * Choosing a package after onboarding (FM-005) instead of signing up: each card leads to the checkout for its package,
 * billing period and currency; the package already ordered is marked.
 */
export type PricingChoice = {
  href: (packageId: string, frequency?: BillingFrequency, countryId?: string) => string;
  /** The package the customer ordered. */
  currentId?: string;
  /** The market to show first: the customer's country, when packages are priced there. */
  countryId?: string;
  /** In place of the Enterprise card's call to action. */
  enterprise: ReactNode;
  /** The customer's own Enterprise quote is shown instead: no generic Enterprise card. */
  hideEnterprise?: boolean;
};

/**
 * The pricing section from the packages Bobton offers (admin → Packages): a free trial banner, one card per Standard
 * package in its display order, and the Enterprise card. Visitors choose a billing period and a currency for all cards. Each card shows its price for that choice, what it includes and
 * its limits.
 */
export function LivePricing({
  data,
  agreements,
  signUp,
  choose,
}: {
  data: SitePackages;
  /** The signed-in customer's own Enterprise packages: shown first, in place of the generic Enterprise card. */
  agreements?: CustomerAgreements;
  signUp: boolean;
  choose?: PricingChoice;
}) {
  const t = useTranslations("landing.pricing");

  const standard = useMemo(
    // When choosing, the customer's own approved Enterprise package (its quote) is listed like the others.
    () =>
      data.packages.filter(
        (p) =>
          (p.type === "Standard" || (choose !== undefined && p.type === "Enterprise")) &&
          p.prices.length > 0,
      ),
    [data, choose],
  );
  const trial = data.packages.find((p) => p.type === "Trial");

  const frequencies = FREQUENCIES.filter((f) =>
    standard.some((p) => p.prices.some((x) => x.frequency === f)),
  );
  const [chosen, setChosen] = useState<BillingFrequency>("Monthly");
  const frequency = frequencies.includes(chosen) ? chosen : (frequencies[0] ?? "Monthly");

  // One currency for every card: the markets any package is priced in; first the customer's own, else UAE dirhams (the
  // platform's home market), else the first.
  const markets = data.markets.filter((m) =>
    standard.some((p) => p.prices.some((x) => x.countryId === m.countryId)),
  );
  const [marketId, setMarketId] = useState(
    () =>
      (
        markets.find((m) => m.countryId === choose?.countryId) ??
        markets.find((m) => m.currencyCode === "AED") ??
        markets[0]
      )?.countryId ?? "",
  );

  /** The best saving of a longer period over paying monthly, across packages in the chosen currency: "Save up to 15%". */
  const savings = (f: BillingFrequency) =>
    Math.round(Math.max(0, ...standard.map((p) => saving(p, marketId, f))) * 100);

  const agreed = agreements?.agreements ?? [];
  // The free trial is a card among the packages; each card lists its limits and features as a short spec sheet, the
  // rest behind its own "Show more".
  // The paid packages are a carousel; the free trial and Enterprise follow as wide cards of their own.
  const canTopUp = [...standard, ...(trial ? [trial] : [])].some(
    (p) => p.clientsCanBuyMore || p.storageCanBuyMore || p.includes.some((x) => x.canBuyMore),
  );

  return (
    <>
      {/* The customer's own agreements, then the packages: a carousel with the card in the middle highlighted */}
      <PlanCarousel
        toolbar={
          <>
            {frequencies.length > 1 && (
              <div
                role="radiogroup"
                aria-label={t("billing")}
                className="flex w-fit flex-wrap items-center justify-center gap-1 rounded-full border bg-card p-1 shadow-xs"
              >
                {frequencies.map((f) => {
                  const saving = f === "Monthly" ? 0 : savings(f);
                  const on = frequency === f;
                  return (
                    <button
                      key={f}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => setChosen(f)}
                      className={cn(
                        "flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        on
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {t(`frequencies.${f}`)}
                      {saving > 0 && (
                        <span
                          className={cn(
                            "rounded-full px-1.5 py-0.5 text-[0.6875rem] font-semibold",
                            on ? "bg-white/20 text-white" : "bg-success-soft text-success-strong",
                          )}
                        >
                          {t("saveUpTo", { percent: saving })}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
            {markets.length > 1 && (
              <CurrencySwitch
                markets={markets}
                value={marketId}
                onChange={setMarketId}
                label={t("currency")}
              />
            )}
          </>
        }
        label={t("carouselLabel")}
        start={Math.max(
          0,
          agreed.length +
            standard.findIndex((p) =>
              choose?.currentId ? p.id === choose.currentId : p.isFeatured,
            ),
        )}
        slides={[
          ...agreed.map((agreement) => ({
            key: agreement.package.id,
            name: agreement.package.name,
            node: (
              <AgreementCard
                agreement={agreement}
                markets={agreements?.markets ?? []}
                frequency={frequency}
              />
            ),
          })),
          ...standard.map((pkg) => ({
            key: pkg.id,
            name: pkg.name,
            node: (
              <PackageCard
                pkg={pkg}
                markets={data.markets}
                marketId={marketId}
                frequency={frequency}
                onFrequency={frequencies.length > 1 ? setChosen : undefined}
                signUp={signUp}
                choose={choose}
              />
            ),
          })),
        ]}
      />
      {trial && <TrialCard trial={trial} signUp={signUp} choose={choose} />}
      {agreed.length === 0 && !choose?.hideEnterprise && (
        <EnterpriseCard
          signUp={signUp}
          action={choose?.enterprise}
          showcase={data.enterprise ?? null}
        />
      )}
      <p className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center text-xs text-muted-foreground">
        {canTopUp && (
          <span className="inline-flex items-center gap-1">
            <CirclePlus className="size-3.5 text-primary" aria-hidden />
            {t("topUpLegend")}
          </span>
        )}
        <span>{t("note")}</span>
      </p>
    </>
  );
}

/**
 * The paid packages as a carousel: up to three cards in view, the one in the middle lifted and highlighted. Arrows and
 * dots move between them, as do swiping and scrolling; it starts on the featured (or current) package. Cards keep their
 * own height, so opening one card's features never moves the others.
 */
function PlanCarousel({
  slides,
  start,
  label,
  toolbar,
}: {
  /** The billing period and currency switches: the arrows sit at the end of their row. */
  toolbar: ReactNode;
  slides: { key: string; name: string; node: ReactNode }[];
  start: number;
  label: string;
}) {
  const t = useTranslations("landing.pricing");
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(Math.min(start, Math.max(slides.length - 1, 0)));

  const slideAt = (i: number) =>
    track.current?.querySelector<HTMLElement>(`[data-slide="${i}"]`) ?? null;

  /** Scrolls so slide i sits in the middle (works in both reading directions). */
  const centre = useCallback((i: number, smooth = true) => {
    const el = track.current;
    const slide = el?.querySelector<HTMLElement>(`[data-slide="${i}"]`);
    if (!el || !slide) return;
    const box = el.getBoundingClientRect();
    const card = slide.getBoundingClientRect();
    el.scrollBy({
      left: card.left + card.width / 2 - (box.left + box.width / 2),
      behavior: smooth ? "smooth" : "instant",
    });
  }, []);

  // Start on the featured (or current) package, and keep the card in the middle centred when the width changes.
  const activeRef = useRef(active);
  // Until the visitor moves the carousel, it keeps returning to its starting card (the browser may reset the scroll
  // after loading the page).
  const moved = useRef(false);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const first = Math.min(start, Math.max(slides.length - 1, 0));
    activeRef.current = first;
    const home = () => centre(moved.current ? activeRef.current : first, false);
    const frame = requestAnimationFrame(home);
    const resized = new ResizeObserver(home);
    resized.observe(el);
    const shown = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) home();
    });
    shown.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      resized.disconnect();
      shown.disconnect();
    };
  }, [centre, start, slides.length]);

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    const middle = box.left + box.width / 2;
    let best = 0;
    let distance = Infinity;
    slides.forEach((_, i) => {
      const r = slideAt(i)?.getBoundingClientRect();
      if (!r) return;
      const d = Math.abs(r.left + r.width / 2 - middle);
      if (d < distance) {
        distance = d;
        best = i;
      }
    });
    activeRef.current = best;
    setActive(best);
  };

  const bar = (controls?: ReactNode) => (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
      {toolbar}
      {controls}
    </div>
  );
  if (slides.length === 0) return bar();
  if (slides.length === 1)
    return (
      <>
        {bar()}
        <div className="mx-auto mt-8 max-w-md">{slides[0]?.node}</div>
      </>
    );

  const go = (i: number) => {
    moved.current = true;
    centre(Math.min(Math.max(i, 0), slides.length - 1));
  };
  const arrow =
    "grid size-8 place-items-center rounded-full text-foreground transition hover:bg-muted hover:text-primary disabled:pointer-events-none disabled:opacity-35 outline-none focus-visible:ring-2 focus-visible:ring-ring";

  return (
    <section aria-roledescription="carousel" aria-label={label} className="relative">
      {bar(
        <div className="flex items-center gap-2 rounded-full border bg-card p-1 shadow-xs">
          <button
            type="button"
            onClick={() => go(active - 1)}
            disabled={active === 0}
            aria-label={t("carouselPrev")}
            className={arrow}
          >
            <ChevronLeft className="size-5 rtl:rotate-180" aria-hidden />
          </button>
          <div className="flex items-center gap-2">
            {slides.map((slide, i) => (
              <button
                key={slide.key}
                type="button"
                onClick={() => go(i)}
                aria-label={t("carouselGoTo", { name: slide.name })}
                aria-current={i === active}
                className={cn(
                  "h-2 rounded-full transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  i === active ? "w-8 bg-primary" : "w-2 bg-border hover:bg-muted-foreground/50",
                )}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(active + 1)}
            disabled={active === slides.length - 1}
            aria-label={t("carouselNext")}
            className={arrow}
          >
            <ChevronRight className="size-5 rtl:rotate-180" aria-hidden />
          </button>
        </div>,
      )}
      <div
        ref={track}
        onScroll={onScroll}
        onPointerDown={() => (moved.current = true)}
        onKeyDown={() => (moved.current = true)}
        className={cn(
          "relative flex snap-x snap-mandatory items-start gap-5 overflow-x-auto overflow-y-hidden scroll-smooth pt-8 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          "[--slide:86%] sm:[--slide:58%] lg:[--slide:calc((100%-2.5rem)/3)]",
          "[mask-image:linear-gradient(to_right,transparent,#000_3%,#000_97%,transparent)]",
        )}
      >
        {/* Room either side, so the first and last cards can sit in the middle */}
        <div aria-hidden className="shrink-0 basis-[calc(50%-var(--slide)/2-1.25rem)]" />
        {slides.map((slide, i) => {
          const on = i === active;
          return (
            <div
              key={slide.key}
              data-slide={i}
              role="group"
              aria-roledescription="slide"
              aria-label={slide.name}
              className={cn(
                "shrink-0 basis-[var(--slide)] snap-center transition-all duration-500 ease-out",
                on
                  ? "z-10 -translate-y-2 [&>article]:shadow-[0_30px_60px_-20px_color-mix(in_oklab,var(--primary)_45%,transparent)]! [&>article]:ring-2! [&>article]:ring-primary/45!"
                  : "scale-[0.95] opacity-80 hover:opacity-100",
              )}
              onClick={on ? undefined : () => go(i)}
            >
              {slide.node}
            </div>
          );
        })}
        <div aria-hidden className="shrink-0 basis-[calc(50%-var(--slide)/2-1.25rem)]" />
      </div>
    </section>
  );
}

function PackageCard({
  pkg,
  markets,
  marketId,
  frequency,
  onFrequency,
  signUp,
  choose,
}: {
  pkg: SitePackage;
  markets: SitePackageMarket[];
  /** The currency chosen for every card; a package not priced in it shows its own first one. */
  marketId: string;
  frequency: BillingFrequency;
  /** Switches every card to another billing period; absent when there is only one. */
  onFrequency?: (frequency: BillingFrequency) => void;
  signUp: boolean;
  choose?: PricingChoice;
}) {
  const t = useTranslations("landing.pricing");
  const format = useFormatter();
  const money = useMoney();
  const featured = pkg.isFeatured;

  // The markets this package is priced in; the chosen one when it is among them.
  const own = markets.filter((m) => pkg.prices.some((x) => x.countryId === m.countryId));
  const current = choose?.currentId === pkg.id;
  const market = own.find((m) => m.countryId === marketId) ?? own[0];
  const currency = market?.currencyCode ?? "AED";

  const price = pkg.prices.find(
    (x) => x.countryId === market?.countryId && x.frequency === frequency,
  );
  const offered = FREQUENCIES.filter((f) =>
    pkg.prices.some((x) => x.countryId === market?.countryId && x.frequency === f),
  );
  const save = Math.round(saving(pkg, market?.countryId ?? "", frequency) * 100);
  const taxes = price?.taxes ?? [];
  const muted = featured ? "text-white/70" : "text-muted-foreground";

  return (
    <article
      aria-labelledby={`package-${pkg.id}`}
      className={cn(
        "relative flex flex-col rounded-3xl border shadow-xs transition-shadow hover:shadow-md",
        "p-5 sm:p-6",
        featured
          ? "border-transparent bg-navy text-navy-foreground shadow-2xl shadow-primary/20 ring-1 ring-primary/40 dark:bg-[linear-gradient(160deg,#1d4ed8_0%,#132a4d_70%)]"
          : "bg-card",
        current && "ring-2 ring-primary",
      )}
    >
      {current ? (
        <span className="absolute -top-3 start-6 inline-flex items-center gap-1 rounded-full bg-success px-3 py-1 text-xs font-semibold text-white shadow-md">
          <Check className="size-3" aria-hidden />
          {t("current")}
        </span>
      ) : null}
      {featured && (
        <span className="absolute -top-3 end-6 inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-md">
          <Sparkles className="size-3" aria-hidden />
          {t("popular")}
        </span>
      )}
      {pkg.type === "Enterprise" && (
        <span className="absolute -top-3 end-6 inline-flex items-center gap-1 rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white shadow-md">
          <Building2 className="size-3" aria-hidden />
          {t("madeForYou")}
        </span>
      )}
      <h3
        id={`package-${pkg.id}`}
        className={cn(
          "text-xl font-semibold tracking-tight",
          featured ? "text-white" : "text-heading",
        )}
      >
        {pkg.name}
      </h3>
      {/* Three lines at most, so prices and buttons line up across the cards */}
      <p
        className={cn("mt-1.5 text-sm leading-5", "line-clamp-2 min-h-10", muted)}
        title={pkg.description ?? undefined}
      >
        {pkg.description}
      </p>

      <div className="mt-4 min-h-[6.75rem]">
        {price ? (
          <>
            <p className="flex flex-wrap items-baseline gap-x-1.5">
              <span className="text-4xl font-semibold tracking-tight tabular-nums">
                {money(price.amount, currency)}
              </span>
              <span className={cn("text-sm font-medium", muted)}>{t(`per.${frequency}`)}</span>
              {save > 0 && (
                <span
                  className={cn(
                    "ms-1 self-center rounded-full px-2 py-0.5 text-[0.6875rem] font-semibold",
                    featured
                      ? "bg-emerald-400/20 text-emerald-200"
                      : "bg-success-soft text-success-strong",
                  )}
                >
                  {t("save", { percent: save })}
                </span>
              )}
            </p>
            <p className={cn("mt-1 text-xs", muted)}>
              {frequency !== "Monthly" &&
                t("perMonthEquivalent", {
                  amount: money(price.amount / MONTHS[frequency], currency),
                }) + " · "}
              {taxes.length > 0
                ? t("plusTax", {
                    taxes: taxes.map((x) => `${x.name} ${format.number(x.rate)}%`).join(", "),
                  })
                : t("noTax")}
            </p>
            {price.platformFee !== null &&
              price.platformFee !== undefined &&
              price.platformFee > 0 && (
                <p
                  className={cn(
                    "mt-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.6875rem] font-medium",
                    featured ? "bg-white/10 text-white/85" : "bg-muted text-muted-foreground",
                  )}
                >
                  <Plus className="size-3" aria-hidden />
                  {t("setupFee", { amount: money(price.platformFee, currency) })}
                </p>
              )}
          </>
        ) : (
          <>
            <p className={cn("text-lg font-semibold", muted)}>
              {t("notOffered", { frequency: t(`frequencies.${frequency}`).toLowerCase() })}
            </p>
            {onFrequency && offered.length > 0 ? (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {offered.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => onFrequency(f)}
                    className={cn(
                      "rounded-full px-3 py-1 text-xs font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      featured
                        ? "bg-white/10 text-white hover:bg-white/20"
                        : "bg-primary/10 text-primary hover:bg-primary/15",
                    )}
                  >
                    {t("seePrice", { frequency: t(`frequencies.${f}`).toLowerCase() })}
                  </button>
                ))}
              </div>
            ) : (
              <p className={cn("mt-1 text-xs", muted)}>
                {t("offeredAs", {
                  frequencies: offered.map((f) => t(`frequencies.${f}`)).join(", "),
                })}
              </p>
            )}
          </>
        )}
      </div>

      {choose ? (
        price ? (
          <Button
            asChild
            size="lg"
            variant={featured ? "secondary" : "default"}
            className={cn(
              "mt-4 w-full rounded-full",
              featured && "bg-white text-[var(--palette-navy)] hover:bg-white/90",
            )}
          >
            <Link href={choose.href(pkg.id, frequency, market?.countryId)}>
              {t("choose", { name: pkg.name })}
            </Link>
          </Button>
        ) : (
          <Button size="lg" variant="outline" disabled className="mt-4 w-full rounded-full">
            {t("choose", { name: pkg.name })}
          </Button>
        )
      ) : (
        signUp && (
          <Button
            asChild
            size="lg"
            variant={featured ? "secondary" : "outline"}
            className={cn(
              "mt-4 w-full rounded-full",
              featured && "bg-white text-[var(--palette-navy)] hover:bg-white/90",
            )}
          >
            <Link href={appLink("/sign-up")}>{t("cta")}</Link>
          </Button>
        )
      )}

      <Specs pkg={pkg} featured={featured} />
    </article>
  );
}

/**
 * The free trial as a wide card below the paid packages: an illustration, what it includes in two columns, and its call
 * to action (the checkout when choosing a package, else signing up).
 */
function TrialCard({
  trial,
  signUp,
  choose,
}: {
  trial: SitePackage;
  signUp: boolean;
  choose?: PricingChoice;
}) {
  const t = useTranslations("landing.pricing");
  const format = useFormatter();
  const current = choose?.currentId === trial.id;
  const href = choose ? choose.href(trial.id) : signUp ? appLink("/sign-up") : undefined;
  const days = trial.trialDays ?? 0;
  const lines = [
    trial.maxClients == null
      ? t("unlimitedClients")
      : `${format.number(trial.maxClients)} ${t("clientsLabel", { count: trial.maxClients })}`,
    `${format.number(trial.storageAmount)} ${trial.storageUnit} ${t("storageLabel")}`,
    ...trial.includes.map((inc) =>
      inc.isUnlimited
        ? `${t("unlimited")} ${inc.name}`
        : inc.unit
          ? `${inc.name} · ${format.number(inc.quantity ?? 0)} ${inc.unit}`
          : inc.name,
    ),
  ];
  return (
    <article
      aria-labelledby={`package-${trial.id}`}
      className={cn(
        "relative mt-10 grid overflow-hidden rounded-3xl border bg-card shadow-xs md:grid-cols-[17rem_minmax(0,1fr)]",
        current && "ring-2 ring-primary",
      )}
    >
      {/* The illustration */}
      <div
        aria-hidden
        className="relative flex min-h-48 items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_45%,color-mix(in_oklab,var(--color-emerald-500)_18%,transparent)_0%,transparent_65%)] p-8"
      >
        <span className="absolute top-8 start-10 size-2 rounded-full bg-emerald-400/70" />
        <span className="absolute bottom-10 end-12 size-3 rounded-full bg-sky-400/50" />
        <Sparkles className="absolute top-10 end-12 size-5 text-emerald-500/70" />
        <Sparkles className="absolute bottom-12 start-10 size-4 text-sky-500/60" />
        <div className="relative">
          <span className="absolute -inset-5 rounded-full border border-dashed border-emerald-500/30" />
          <span className="absolute -inset-10 rounded-full border border-emerald-500/10" />
          <span className="relative grid size-24 rotate-[-6deg] place-items-center rounded-[1.75rem] bg-[linear-gradient(140deg,#10b981_0%,#0ea5e9_100%)] text-white shadow-[0_18px_40px_-12px_rgba(16,185,129,0.55)] ring-4 ring-white/60 dark:ring-white/10">
            <Gift className="size-11" strokeWidth={1.6} />
          </span>
        </div>
      </div>

      {/* What it is and what it includes */}
      <div className="flex flex-col p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <h3
            id={`package-${trial.id}`}
            className="text-2xl font-semibold tracking-tight text-heading"
          >
            {trial.name}
          </h3>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/12 px-2.5 py-0.5 text-xs font-semibold text-success-strong">
            <Gift className="size-3" aria-hidden />
            {t("trial.badge", { days })}
          </span>
          {current && (
            <span className="inline-flex items-center gap-1 rounded-full bg-success px-2.5 py-0.5 text-xs font-semibold text-white">
              <Check className="size-3" aria-hidden />
              {t("current")}
            </span>
          )}
        </div>
        <p className="mt-1.5 text-sm text-muted-foreground">
          {trial.description || t("trial.description")}
        </p>
        <ul className="mt-5 grid gap-x-8 gap-y-2.5 border-t pt-5 sm:grid-cols-2">
          {lines.map((line) => (
            <li key={line} className="flex items-start gap-2.5 text-sm">
              <Check className="mt-0.5 size-4 shrink-0 text-success-strong" aria-hidden />
              <span className="min-w-0">{line}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
          {href && (
            <Button
              asChild
              size="lg"
              className="rounded-full bg-success px-6 text-white hover:bg-success/90"
            >
              <Link href={href}>{current ? t("current") : t("trial.cta")}</Link>
            </Button>
          )}
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-heading">{t("free")}</span> {t("forDays", { days })}{" "}
            · {t("trial.noCard")}
          </p>
        </div>
      </div>
    </article>
  );
}

/**
 * What a package includes as a short spec sheet: clients and storage as two tiles, then one line per feature with its
 * allowance; ⊕ marks what can be topped up. The first few features show; this card's own "Show more" lists the rest.
 */
function Specs({ pkg, featured }: { pkg: SitePackage; featured: boolean }) {
  const t = useTranslations("landing.pricing");
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const moreRef = useRef<HTMLButtonElement>(null);
  const format = useFormatter();
  const unlimited = pkg.maxClients === null || pkg.maxClients === undefined;
  const shown = pkg.includes.slice(0, FEATURE_PREVIEW);
  const hidden = pkg.includes.length - FEATURE_PREVIEW;
  const muted = featured ? "text-white/65" : "text-muted-foreground";

  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);
  const close = () => {
    setOpen(false);
    moreRef.current?.focus();
  };

  const topUp = (on: boolean) =>
    on ? (
      <CirclePlus
        className={cn("size-3.5 shrink-0", featured ? "text-sky-300" : "text-primary")}
        aria-label={t("topUpHint")}
      >
        <title>{t("topUpHint")}</title>
      </CirclePlus>
    ) : null;

  const tile = cn(
    "rounded-xl px-3 py-2.5",
    featured ? "bg-white/[0.07] ring-1 ring-white/10" : "bg-muted/60 ring-1 ring-border/60",
  );

  const row = (inc: SitePackage["includes"][number]) => (
    <li key={inc.name} className="flex items-center gap-2 py-2">
      <Check
        className={cn("size-3.5 shrink-0", featured ? "text-emerald-300" : "text-success-strong")}
        aria-hidden
      />
      <span
        className={cn("min-w-0 flex-1 truncate", featured ? "text-white/85" : "text-foreground")}
        title={inc.name}
      >
        {inc.name}
      </span>
      <span className="shrink-0 font-semibold tabular-nums">
        {inc.isUnlimited
          ? t("unlimited")
          : `${format.number(inc.quantity ?? 0)}${inc.unit ? ` ${inc.unit}` : ""}`}
      </span>
      <span className="w-3.5 shrink-0">{topUp(inc.canBuyMore)}</span>
    </li>
  );

  return (
    <div
      className={cn(
        "relative mt-5 flex flex-1 flex-col border-t pt-5",
        featured ? "border-white/15" : "border-border",
      )}
    >
      <div className="grid grid-cols-2 gap-2">
        <div className={tile}>
          <p className={cn("flex items-center gap-1 text-[0.6875rem] font-medium", muted)}>
            {unlimited ? (
              <InfinityIcon className="size-3" aria-hidden />
            ) : (
              <Users className="size-3" aria-hidden />
            )}
            {t("clientsTile")}
          </p>
          <p className="mt-0.5 flex items-center gap-1 text-base font-semibold tabular-nums">
            {unlimited ? t("unlimited") : format.number(pkg.maxClients!)}
            {topUp(pkg.clientsCanBuyMore)}
          </p>
        </div>
        <div className={tile}>
          <p className={cn("flex items-center gap-1 text-[0.6875rem] font-medium", muted)}>
            <HardDrive className="size-3" aria-hidden />
            {t("storageTile")}
          </p>
          <p className="mt-0.5 flex items-center gap-1 text-base font-semibold tabular-nums">
            {format.number(pkg.storageAmount)} {pkg.storageUnit}
            {topUp(pkg.storageCanBuyMore)}
          </p>
        </div>
      </div>

      {pkg.includes.length > 0 && (
        <ul
          className={cn(
            "mt-3 divide-y text-[0.8125rem]",
            featured ? "divide-white/10" : "divide-border/70",
          )}
        >
          {shown.map(row)}
        </ul>
      )}

      {hidden > 0 && (
        <button
          ref={moreRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          className={cn(
            "group mt-3 flex w-full items-center gap-2.5 rounded-2xl border border-dashed px-3 py-2.5 text-start text-xs font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
            featured
              ? "border-white/20 text-sky-100 hover:border-white/40 hover:bg-white/[0.06]"
              : "border-primary/30 text-primary hover:border-primary/60 hover:bg-primary/[0.04]",
          )}
        >
          <span
            className={cn(
              "grid size-7 place-items-center rounded-full text-[0.6875rem] font-bold tabular-nums",
              featured ? "bg-white/15 text-white" : "bg-primary text-primary-foreground",
            )}
          >
            +{hidden}
          </span>
          <span className="flex-1">{t("moreFeatures", { count: hidden })}</span>
          <ListChecks className="size-4 transition-transform group-hover:scale-110" aria-hidden />
        </button>
      )}

      {/* Every feature, over this card's own spec sheet: the card keeps its size, the others don't move */}
      {hidden > 0 && (
        <div
          role="dialog"
          aria-label={t("allFeatures", { name: pkg.name })}
          inert={!open}
          onKeyDown={(e) => e.key === "Escape" && close()}
          className={cn(
            "absolute inset-x-0 top-3 bottom-0 z-20 flex flex-col overflow-hidden rounded-2xl shadow-xl ring-1 transition-all duration-300 ease-out",
            featured ? "bg-[#0f2547] ring-white/15" : "bg-card ring-border",
            open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
          )}
        >
          <div
            className={cn(
              "flex items-center gap-2 border-b px-4 py-3",
              featured ? "border-white/10" : "border-border",
            )}
          >
            <ListChecks
              className={cn("size-4", featured ? "text-sky-300" : "text-primary")}
              aria-hidden
            />
            <p className="min-w-0 flex-1 truncate text-sm font-semibold">
              {t("allFeatures", { name: pkg.name })}
            </p>
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-[0.6875rem] font-semibold tabular-nums",
                featured ? "bg-white/10" : "bg-muted",
              )}
            >
              {pkg.includes.length}
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label={t("closeFeatures")}
              className={cn(
                "grid size-7 place-items-center rounded-full transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                featured ? "hover:bg-white/10" : "hover:bg-muted",
              )}
            >
              <X className="size-4" aria-hidden />
            </button>
          </div>
          <ul
            className={cn(
              "flex-1 divide-y overflow-y-auto px-4 text-[0.8125rem]",
              featured ? "divide-white/10" : "divide-border/70",
            )}
          >
            {pkg.includes.map(row)}
          </ul>
        </div>
      )}
    </div>
  );
}

/**
 * A currency choice: a segmented control, one segment per currency. Above the cards it sets every card's currency;
 * `featured` is the small one inside a dark card (an agreement with its own currencies).
 */
function CurrencySwitch({
  markets,
  value,
  onChange,
  label,
  featured,
}: {
  markets: SitePackageMarket[];
  value: string;
  onChange: (countryId: string) => void;
  label: string;
  featured?: boolean;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn(
        "flex w-fit shrink-0 items-center rounded-full border",
        featured ? "gap-0.5 border-white/20 bg-white/5 p-0.5" : "gap-1 bg-card p-1 shadow-xs",
      )}
    >
      {markets.map((m) => {
        const on = m.countryId === value;
        return (
          <button
            key={m.countryId}
            type="button"
            role="radio"
            aria-checked={on}
            title={m.countryName}
            onClick={() => onChange(m.countryId)}
            className={cn(
              "rounded-full font-semibold tabular-nums transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
              featured ? "px-2.5 py-1 text-[0.6875rem]" : "min-w-12 px-3 py-1.5 text-sm",
              on
                ? featured
                  ? "bg-white text-[var(--palette-navy)] shadow-sm"
                  : "bg-primary text-primary-foreground shadow-sm"
                : featured
                  ? "text-white/70 hover:text-white"
                  : "text-muted-foreground hover:text-foreground",
            )}
          >
            {m.currencyCode}
            <span className="sr-only"> · {m.countryName}</span>
          </button>
        );
      })}
    </div>
  );
}

/** One "Includes" line: a tick, the text, and "Top-ups" when more can be bought. */
function Line({
  icon: Icon,
  featured,
  topUp,
  children,
}: {
  icon: typeof Check;
  featured: boolean;
  topUp: boolean;
  children: React.ReactNode;
}) {
  const t = useTranslations("landing.pricing");
  return (
    <li className="flex items-start gap-2.5 text-sm">
      <span
        aria-hidden
        className={cn(
          "mt-0.5 grid size-4 shrink-0 place-items-center rounded-full",
          featured ? "bg-white/15 text-white" : "bg-success-soft text-success-strong",
        )}
      >
        <Icon className="size-3" />
      </span>
      <span className={cn("min-w-0 flex-1", featured ? "text-white/90" : "text-foreground")}>
        {children}
        {topUp && (
          <span
            title={t("topUpHint")}
            className={cn(
              "ms-1.5 inline-flex rounded-full px-1.5 py-px align-middle text-[0.625rem] font-semibold",
              featured ? "bg-white/15 text-white" : "bg-primary/10 text-primary",
            )}
          >
            {t("topUp")}
          </span>
        )}
      </span>
    </li>
  );
}

/**
 * An Enterprise package agreed with the signed-in customer: its own terms, set apart from the list prices. It shows the
 * price for the chosen billing period when it has one, otherwise its first price; without prices, "As agreed".
 */
function AgreementCard({
  agreement,
  markets,
  frequency,
}: {
  agreement: CustomerAgreements["agreements"][number];
  markets: SitePackageMarket[];
  frequency: BillingFrequency;
}) {
  const t = useTranslations("landing.pricing");
  const format = useFormatter();
  const money = useMoney();
  const pkg = agreement.package;

  const own = markets.filter((m) => pkg.prices.some((x) => x.countryId === m.countryId));
  const [marketId, setMarketId] = useState(
    () => (own.find((m) => m.currencyCode === "AED") ?? own[0])?.countryId ?? "",
  );
  const market = own.find((m) => m.countryId === marketId) ?? own[0];
  const currency = market?.currencyCode ?? "AED";
  const inMarket = pkg.prices.filter((x) => x.countryId === market?.countryId);
  const price = inMarket.find((x) => x.frequency === frequency) ?? inMarket[0];
  const taxes = price?.taxes ?? [];

  return (
    <article
      aria-labelledby={`agreement-${pkg.id}`}
      className="relative flex flex-col rounded-3xl bg-[linear-gradient(150deg,#0b1f3a_0%,#13305c_55%,#1d4ed8_140%)] p-6 text-white shadow-2xl shadow-primary/25 ring-1 ring-sky-300/30 sm:p-7"
    >
      <span className="absolute -top-3 end-6 inline-flex items-center gap-1 rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-white shadow-md">
        <ShieldCheck className="size-3" aria-hidden />
        {t("agreement.badge")}
      </span>

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-wide text-sky-200/90 uppercase">
            {t("agreement.kicker")}
          </p>
          <h3 id={`agreement-${pkg.id}`} className="mt-1 text-lg font-semibold text-white">
            {pkg.name}
          </h3>
        </div>
        {own.length > 1 && (
          <CurrencySwitch
            markets={own}
            value={market?.countryId ?? ""}
            onChange={setMarketId}
            featured
            label={t("currencyFor", { name: pkg.name })}
          />
        )}
      </div>
      {pkg.description && <p className="mt-1 text-sm text-white/70">{pkg.description}</p>}
      {agreement.agreementReference && (
        <p className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[0.6875rem] font-medium text-white/85">
          <FileSignature className="size-3" aria-hidden />
          {t("agreement.reference", { reference: agreement.agreementReference })}
        </p>
      )}

      <div className="mt-6 min-h-[5.5rem]">
        {price ? (
          <>
            <p className="flex flex-wrap items-baseline gap-x-1.5">
              <span className="text-4xl font-semibold tracking-tight tabular-nums">
                {money(price.amount, currency)}
              </span>
              <span className="text-sm font-medium text-white/70">
                {t(`per.${price.frequency}`)}
              </span>
            </p>
            <p className="mt-1 text-xs text-white/70">
              {price.frequency !== "Monthly" &&
                t("perMonthEquivalent", {
                  amount: money(price.amount / MONTHS[price.frequency], currency),
                }) + " · "}
              {taxes.length > 0
                ? t("plusTax", {
                    taxes: taxes.map((x) => `${x.name} ${format.number(x.rate)}%`).join(", "),
                  })
                : t("noTax")}
            </p>
            {price.platformFee !== null &&
              price.platformFee !== undefined &&
              price.platformFee > 0 && (
                <p className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[0.6875rem] font-medium text-white/85">
                  <Plus className="size-3" aria-hidden />
                  {t("setupFee", { amount: money(price.platformFee, currency) })}
                </p>
              )}
          </>
        ) : (
          <>
            <p className="text-4xl font-semibold tracking-tight">{t("agreement.asAgreed")}</p>
            <p className="mt-1 text-xs text-white/70">{t("agreement.asAgreedNote")}</p>
          </>
        )}
      </div>

      <Button
        asChild
        size="lg"
        variant="secondary"
        className="mt-6 w-full rounded-full bg-white text-[var(--palette-navy)] hover:bg-white/90"
      >
        <Link href={appLink("/support")}>
          <Headset aria-hidden />
          {t("agreement.cta")}
        </Link>
      </Button>

      <div className="mt-7 border-t border-white/15 pt-6">
        <p className="text-xs font-semibold tracking-wide text-white/70 uppercase">
          {t("includes")}
        </p>
        <ul className="mt-4 space-y-3">
          <Line
            icon={pkg.maxClients === null || pkg.maxClients === undefined ? InfinityIcon : Users}
            featured
            topUp={pkg.clientsCanBuyMore}
          >
            {pkg.maxClients === null || pkg.maxClients === undefined ? (
              <strong className="font-semibold">{t("unlimitedClients")}</strong>
            ) : (
              <>
                <strong className="font-semibold">{format.number(pkg.maxClients)}</strong>{" "}
                {t("clientsLabel", { count: pkg.maxClients })}
              </>
            )}
          </Line>
          <Line icon={HardDrive} featured topUp={pkg.storageCanBuyMore}>
            <strong className="font-semibold">
              {format.number(pkg.storageAmount)} {pkg.storageUnit}
            </strong>{" "}
            {t("storageLabel")}
          </Line>
          {pkg.includes.map((inc) => (
            <Line key={inc.name} icon={Check} featured topUp={inc.canBuyMore}>
              {inc.isUnlimited ? (
                <>
                  <strong className="font-semibold">{t("unlimited")}</strong> {inc.name}
                </>
              ) : (
                <>
                  {inc.name}
                  {" · "}
                  <strong className="font-semibold tabular-nums">
                    {format.number(inc.quantity ?? 0)}
                  </strong>
                  {inc.unit ? ` ${inc.unit}` : ""}
                </>
              )}
            </Line>
          ))}
          {agreement.supportModel && (
            <Line icon={Headset} featured topUp={false}>
              <span className="text-white/70">{t("agreement.support")}:</span>{" "}
              {agreement.supportModel}
            </Line>
          )}
        </ul>
      </div>
    </article>
  );
}

/**
 * The Enterprise card: a wide, dark card set apart from the list prices, with "Custom" pricing and a call to action. Its
 * name, description and includes come from the Enterprise showcase (admin → Packages) once one is approved; without one,
 * the standard text.
 */
function EnterpriseCard({
  signUp,
  action,
  showcase,
}: {
  signUp: boolean;
  action?: ReactNode;
  showcase: SitePackage | null;
}) {
  const t = useTranslations("landing.pricing");
  const format = useFormatter();
  const items: { key: string; name: string; amount?: string }[] =
    showcase && showcase.includes.length > 0
      ? showcase.includes.map((inc) => ({
          key: inc.name,
          name: inc.name,
          // A metered feature shows its allowance; a capability (no unit) is just named.
          amount: inc.unit
            ? inc.isUnlimited
              ? t("unlimited")
              : `${format.number(inc.quantity ?? 0)} ${inc.unit}`
            : undefined,
        }))
      : enterpriseFeatures.map((feature) => ({
          key: feature,
          name: t(`plans.enterprise.features.${feature}`),
        }));
  return (
    <article
      aria-labelledby="package-enterprise"
      className="relative isolate mt-6 grid gap-8 overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#0b1f3a_0%,#13305c_55%,#1d4ed8_140%)] p-6 text-white shadow-lg sm:p-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12"
    >
      <span
        aria-hidden
        className="absolute -top-24 -end-16 -z-10 size-72 rounded-full bg-sky-400/20 blur-3xl"
      />
      <span
        aria-hidden
        className="absolute -bottom-28 start-1/3 -z-10 size-72 rounded-full bg-indigo-500/20 blur-3xl"
      />

      {/* What it is, its price and the call to action */}
      <div className="flex flex-col">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-sky-100 ring-1 ring-white/20">
          <Building2 className="size-3.5" aria-hidden />
          {t("plans.enterprise.name")}
        </span>
        <h3 id="package-enterprise" className="mt-4 text-2xl font-semibold tracking-tight">
          {showcase?.name ?? t("plans.enterprise.name")}
        </h3>
        <p className="mt-1.5 text-sm text-white/75">
          {showcase?.description ?? t("plans.enterprise.for")}
        </p>
        <div className="mt-6">
          <p className="text-4xl font-semibold tracking-tight">{t("custom")}</p>
          <p className="mt-1 text-xs text-white/65">{t("customNote")}</p>
        </div>
        {action ? (
          <div className="mt-6">{action}</div>
        ) : (
          signUp && (
            <Button
              asChild
              size="lg"
              className="mt-6 w-fit rounded-full bg-white px-6 text-[var(--palette-navy)] hover:bg-white/90"
            >
              <Link href="/#demo">
                <Headset aria-hidden />
                {t("ctaEnterprise")}
              </Link>
            </Button>
          )
        )}
      </div>

      {/* What it includes */}
      <div className="self-center rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10 sm:p-6">
        <p className="text-xs font-semibold tracking-wide text-sky-100/80 uppercase">
          {t("includes")}
        </p>
        <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {items.map((item) => (
            <li key={item.key} className="flex items-start gap-2.5 text-sm">
              <EnterpriseTick />
              <span className="min-w-0 flex-1 text-white/90">{item.name}</span>
              {item.amount && (
                <span className="shrink-0 font-semibold tabular-nums">{item.amount}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function EnterpriseTick() {
  return (
    <span
      aria-hidden
      className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-emerald-400/20 text-emerald-300"
    >
      <Check className="size-3" />
    </span>
  );
}
