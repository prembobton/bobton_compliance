"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Activity,
  ArrowRight,
  BarChart3,
  BellRing,
  Briefcase,
  Check,
  ClipboardCheck,
  FileText,
  Gauge,
  Radar,
  Search,
  Sparkles,
  UserCheck,
  UserPlus,
  Users,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { appLink } from "@/lib/links";

export type LifecycleStage = { key: string; label: string; count: string; summary: string };
export type LifecycleCapability = { key: string; stage: string; title: string; body: string };
export type LifecycleManaged = {
  stage: string;
  stageLabel: string;
  badge: string;
  title: string;
  body: string;
  /** Omitted for a visitor that already signed up (it is onboarding). */
  cta?: string;
};

/** Icons live here (client side) so the server only passes plain, serialisable text. */
const icons: Record<string, LucideIcon> = {
  onboarding: UserPlus,
  kyc: Users,
  cdd: UserCheck,
  edd: Search,
  screening: Radar,
  risk: Gauge,
  monitoring: Activity,
  cases: BellRing,
  str: FileText,
  audit: ClipboardCheck,
  analytics: BarChart3,
  assistant: Sparkles,
};

/** Where "the reader is" on screen, as a share of the viewport height. */
const FOCUS_LINE = 0.4;
const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Scroll-told compliance lifecycle.
 *
 * Desktop: a pinned story panel on the left (current stage number, name, summary and a vertical stage list) and a
 * vertical timeline on the right where each stage is its own block of capability cards. Mobile & tablet: a pinned
 * compact progress bar above a single-column timeline.
 *
 * As the reader scrolls, the timeline line fills downward, the stage block crossing the focus line becomes active
 * (its node fills, its cards light up, earlier nodes turn into checks) and the story panel cross-fades to that
 * stage. Cards rise in as they enter the viewport. One rAF-throttled scroll handler writes progress to a CSS
 * variable (no React re-render per frame); React only re-renders when the active stage changes. With reduced
 * motion, everything renders in place and only the highlighting changes.
 */
export function LifecycleFlow({
  stages,
  capabilities,
  managed,
  railLabel,
  stepOf,
  stageLabel,
  cta,
}: {
  stages: LifecycleStage[];
  capabilities: LifecycleCapability[];
  managed: LifecycleManaged;
  railLabel: string;
  /** "Step n of total" for each stage index. */
  stepOf: string[];
  /** The word "Stage". */
  stageLabel: string;
  /** The sign-up button; omitted for a visitor that already signed up (it is onboarding). */
  cta?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLOListElement>(null);
  const blockRefs = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [revealed, setRevealed] = useState<Set<string>>(() => new Set());

  // Reveal-on-enter for every element tagged with data-reveal.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const shown: string[] = [];
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          shown.push((entry.target as HTMLElement).dataset.reveal!);
          observer.unobserve(entry.target);
        }
        if (shown.length)
          setRevealed((previous) => {
            const next = new Set(previous);
            shown.forEach((id) => next.add(id));
            return next;
          });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    container.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Timeline progress + active stage.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const timeline = timelineRef.current;
      const container = containerRef.current;
      if (!timeline || !container) return;
      const focus = window.innerHeight * FOCUS_LINE;

      const rect = timeline.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (focus - rect.top) / Math.max(1, rect.height)));
      container.style.setProperty("--lifecycle-progress", progress.toFixed(4));

      let current = 0;
      blockRefs.current.forEach((el, index) => {
        if (el && el.getBoundingClientRect().top <= focus) current = index;
      });
      setActive((previous) => (previous === current ? previous : current));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  /** Bring a stage block to the focus line. */
  const goToStage = (index: number) => {
    const el = blockRefs.current[index];
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.3;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  };

  const status = (index: number) =>
    index < active ? "complete" : index === active ? "active" : "upcoming";
  const current = stages[active]!;
  const reveal = (id: string) =>
    revealed.has(id)
      ? "translate-y-0 opacity-100"
      : "motion-safe:translate-y-8 motion-safe:opacity-0";

  return (
    <div
      ref={containerRef}
      className="relative mt-14 [--lifecycle-progress:0] lg:grid lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-16 xl:gap-20"
    >
      {/* ── Story panel (desktop) ── */}
      <aside className="hidden lg:block">
        <div className="sticky top-28">
          <div className="relative overflow-hidden rounded-3xl border bg-card p-7 shadow-xs">
            <div
              aria-hidden
              className="absolute -top-16 -end-16 size-48 rounded-full bg-primary/15 blur-3xl dark:bg-primary/25"
            />
            {/* Current stage — cross-fades on change. */}
            <div key={current.key} className="relative">
              <p className="animate-in text-xs font-semibold tracking-[0.12em] text-primary uppercase duration-500 fade-in motion-reduce:animate-none">
                {stageLabel} {pad(active + 1)} / {pad(stages.length)}
              </p>
              <p
                aria-hidden
                className="mt-3 animate-in bg-[linear-gradient(135deg,var(--primary),#38bdf8)] bg-clip-text text-7xl leading-none font-semibold tracking-tighter text-transparent tabular-nums duration-500 fade-in slide-in-from-bottom-3 motion-reduce:animate-none"
              >
                {pad(active + 1)}
              </p>
              <h3 className="mt-4 animate-in text-2xl font-semibold tracking-tight text-heading duration-500 fade-in slide-in-from-bottom-2 motion-reduce:animate-none">
                {current.label}
              </h3>
              <p className="mt-2 min-h-[4.5rem] animate-in text-sm leading-relaxed text-muted-foreground delay-75 duration-500 fade-in fill-mode-both motion-reduce:animate-none">
                {current.summary}
              </p>
            </div>

            {/* Stage list with a vertical progress line. */}
            <nav aria-label={railLabel} className="relative mt-6 border-t pt-6">
              <ol className="relative space-y-1">
                <span
                  aria-hidden
                  className="absolute top-4 bottom-4 start-[0.9375rem] w-0.5 rounded-full bg-border"
                >
                  <span className="absolute inset-0 origin-top scale-y-[var(--lifecycle-progress)] rounded-full bg-gradient-to-b from-primary to-sky-400 transition-transform duration-150 ease-out motion-reduce:transition-none" />
                </span>
                {stages.map((stage, index) => {
                  const state = status(index);
                  return (
                    <li key={stage.key}>
                      <button
                        type="button"
                        onClick={() => goToStage(index)}
                        aria-current={state === "active" ? "step" : undefined}
                        className={cn(
                          "group relative flex w-full items-center gap-3 rounded-xl py-1.5 pe-2 text-start transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          state === "active" && "bg-accent/60",
                        )}
                      >
                        <span
                          className={cn(
                            "relative grid size-8 shrink-0 place-items-center rounded-full border text-[0.6875rem] font-semibold ring-4 ring-card transition-all duration-500",
                            EASE,
                            state === "upcoming" &&
                              "bg-card text-muted-foreground group-hover:border-primary/40 group-hover:text-primary",
                            state === "active" &&
                              "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/30",
                            state === "complete" && "border-primary/40 bg-accent text-primary",
                          )}
                        >
                          {state === "complete" ? (
                            <Check className="size-3.5" aria-hidden />
                          ) : (
                            pad(index + 1)
                          )}
                        </span>
                        <span
                          className={cn(
                            "min-w-0 flex-1 truncate text-sm font-semibold transition-colors duration-300",
                            state === "upcoming" ? "text-muted-foreground" : "text-heading",
                          )}
                        >
                          {stage.label}
                        </span>
                        <span className="text-[0.6875rem] text-muted-foreground tabular-nums">
                          {stage.count}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </nav>

            {cta && (
              <Button className="mt-6 w-full rounded-full" asChild>
                <Link href={appLink("/sign-up")}>
                  {cta}
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
            )}
          </div>
        </div>
      </aside>

      <div className="min-w-0">
        {/* ── Compact progress bar (mobile & tablet) ── */}
        <nav
          aria-label={railLabel}
          className="sticky top-16 z-30 -mx-4 mb-8 border-b border-border/60 bg-background/85 px-4 py-3 backdrop-blur-md supports-[backdrop-filter]:bg-background/70 sm:-mx-6 sm:px-6 lg:hidden"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[0.6875rem] font-medium text-muted-foreground tabular-nums">
                {stepOf[active]}
              </p>
              <p
                key={active}
                className="animate-in truncate text-sm font-semibold text-heading duration-300 fade-in slide-in-from-bottom-1 motion-reduce:animate-none"
              >
                {current.label}
              </p>
            </div>
            <ol className="flex items-center gap-1">
              {stages.map((stage, index) => {
                const state = status(index);
                return (
                  <li key={stage.key}>
                    <button
                      type="button"
                      onClick={() => goToStage(index)}
                      aria-label={`${stepOf[index]}: ${stage.label}`}
                      aria-current={state === "active" ? "step" : undefined}
                      className="grid size-6 place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span
                        className={cn(
                          "block rounded-full transition-all duration-300",
                          state === "active" ? "h-2 w-5 bg-primary" : "size-2",
                          state === "complete" && "bg-primary/50",
                          state === "upcoming" && "bg-border",
                        )}
                      />
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
          <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-border">
            <div className="h-full origin-left scale-x-[var(--lifecycle-progress)] rounded-full bg-gradient-to-r from-primary rtl:origin-right rtl:bg-gradient-to-l to-sky-400 transition-transform duration-150 ease-out motion-reduce:transition-none" />
          </div>
        </nav>

        {/* ── Timeline ── */}
        <ol ref={timelineRef} className="relative space-y-14 sm:space-y-16">
          {/* Line from the first node to the last, filling downward. */}
          <span
            aria-hidden
            className="absolute top-5 bottom-5 start-[1.1875rem] w-0.5 rounded-full bg-border"
          >
            <span className="absolute inset-0 origin-top scale-y-[var(--lifecycle-progress)] rounded-full bg-gradient-to-b from-primary via-primary to-sky-400 transition-transform duration-150 ease-out motion-reduce:transition-none" />
          </span>

          {stages.map((stage, index) => {
            const state = status(index);
            const items = capabilities.filter((c) => c.stage === stage.key);
            const isManaged = stage.key === managed.stage;
            return (
              <li
                key={stage.key}
                ref={(el) => {
                  blockRefs.current[index] = el;
                }}
                className="relative ps-14 sm:ps-16"
              >
                {/* Node */}
                <span className="absolute top-0 start-0 grid size-10 place-items-center">
                  {state === "active" && (
                    <span
                      aria-hidden
                      className="absolute inset-0 animate-ping rounded-full bg-primary/25 [animation-duration:2.2s] motion-reduce:hidden"
                    />
                  )}
                  <span
                    className={cn(
                      "relative grid size-10 place-items-center rounded-full border text-sm font-semibold ring-[6px] ring-background transition-all duration-500",
                      EASE,
                      state === "upcoming" && "bg-card text-muted-foreground",
                      state === "active" &&
                        "scale-110 border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/30 motion-reduce:scale-100",
                      state === "complete" && "border-primary/40 bg-accent text-primary",
                    )}
                  >
                    {state === "complete" ? (
                      <Check className="size-4" aria-hidden />
                    ) : (
                      pad(index + 1)
                    )}
                  </span>
                </span>

                {/* Stage heading */}
                <div
                  data-reveal={`h-${stage.key}`}
                  className={cn(
                    "transition-[opacity,translate] duration-700",
                    EASE,
                    reveal(`h-${stage.key}`),
                  )}
                >
                  <p className="text-[0.6875rem] font-semibold tracking-[0.12em] text-primary uppercase">
                    {stageLabel} {pad(index + 1)} · {stage.count}
                  </p>
                  <h3
                    className={cn(
                      "mt-1 text-xl font-semibold tracking-tight transition-colors duration-500 sm:text-2xl",
                      state === "upcoming" ? "text-muted-foreground" : "text-heading",
                    )}
                  >
                    {stage.label}
                  </h3>
                  {/* On desktop the story panel carries the summary. */}
                  <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted-foreground lg:hidden">
                    {stage.summary}
                  </p>
                </div>

                {/* Cards */}
                {isManaged ? (
                  <div
                    data-reveal="managed"
                    className={cn(
                      "relative isolate mt-6 overflow-hidden rounded-3xl bg-navy p-6 text-navy-foreground shadow-lg transition-[opacity,translate] duration-700 sm:p-8",
                      EASE,
                      reveal("managed"),
                    )}
                  >
                    <div
                      aria-hidden
                      className={cn(
                        "absolute -top-20 -end-20 -z-10 size-72 rounded-full bg-primary/40 blur-3xl transition-opacity duration-1000",
                        state === "active" ? "opacity-100" : "opacity-50",
                      )}
                    />
                    <div className="flex flex-col gap-5 xl:flex-row xl:items-center">
                      <span
                        aria-hidden
                        className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/15"
                      >
                        <Briefcase className="size-6" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="flex flex-wrap items-center gap-2 text-[0.6875rem] font-semibold tracking-[0.08em] text-sky-300 uppercase">
                          {managed.stageLabel}
                          <span className="rounded-full bg-white/10 px-2 py-0.5 tracking-normal text-white/80 normal-case">
                            {managed.badge}
                          </span>
                        </p>
                        <h4 className="mt-1 text-lg font-semibold">{managed.title}</h4>
                        <p className="mt-1 text-sm text-white/75">{managed.body}</p>
                      </div>
                      {managed.cta && (
                        <Button
                          className="w-fit rounded-full bg-white text-[var(--palette-navy)] hover:bg-white/90"
                          asChild
                        >
                          <Link href={appLink("/sign-up")}>
                            {managed.cta}
                            <ArrowRight aria-hidden />
                          </Link>
                        </Button>
                      )}
                    </div>
                  </div>
                ) : (
                  <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                    {items.map((capability, i) => {
                      const Icon = icons[capability.key] ?? Sparkles;
                      const id = `c-${capability.key}`;
                      const delay = `${(i % 2) * 100}ms`;
                      return (
                        <li
                          key={capability.key}
                          data-reveal={id}
                          // Stagger only the reveal (opacity, translate); highlight changes stay immediate.
                          style={{ transitionDelay: `${delay}, ${delay}, 0ms, 0ms` }}
                          className={cn(
                            "group relative flex flex-col overflow-hidden rounded-3xl border bg-card p-6 shadow-xs",
                            "transition-[opacity,translate,border-color,box-shadow] duration-700",
                            EASE,
                            "hover:border-primary/30 hover:shadow-lg",
                            reveal(id),
                            state === "active" && "border-primary/35 shadow-md shadow-primary/5",
                          )}
                        >
                          <div
                            aria-hidden
                            className={cn(
                              "absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent transition-opacity duration-500",
                              state === "active"
                                ? "opacity-100"
                                : "opacity-0 group-hover:opacity-100",
                            )}
                          />
                          <span
                            aria-hidden
                            className={cn(
                              "grid size-11 place-items-center rounded-2xl transition-colors duration-500",
                              state === "active"
                                ? "bg-primary text-primary-foreground"
                                : "bg-accent text-primary group-hover:bg-primary group-hover:text-primary-foreground",
                            )}
                          >
                            <Icon className="size-5" />
                          </span>
                          <h4 className="mt-5 font-semibold text-heading">{capability.title}</h4>
                          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                            {capability.body}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
