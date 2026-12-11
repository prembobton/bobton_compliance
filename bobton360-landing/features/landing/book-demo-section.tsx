import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  Clock3,
  MonitorPlay,
  Send,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Eyebrow, Glow } from "./section-intro";
import { appLink } from "@/lib/links";

const points = ["tailored", "live", "free"] as const;

/** How a demo request unfolds, shown as a small timeline on the right of the section. */
const steps: { key: "request" | "contact" | "walkthrough"; icon: LucideIcon }[] = [
  { key: "request", icon: Send },
  { key: "contact", icon: CalendarCheck2 },
  { key: "walkthrough", icon: MonitorPlay },
];

/** Landing-page invitation to request a demo (BRD FM-003); the button opens the Book Demo page. */
export async function BookDemoSection() {
  const t = await getTranslations("landing.demo");

  return (
    <section
      id="demo"
      aria-labelledby="demo-title"
      className="relative isolate mx-auto max-w-7xl scroll-mt-20 px-4 pb-24 sm:px-6"
    >
      <Glow className="top-1/2 left-1/3 h-80 w-[40rem] -translate-x-1/2 -translate-y-1/2 opacity-70" />
      <div className="grid items-center gap-10 overflow-hidden rounded-[2rem] border bg-card/80 p-6 shadow-sm backdrop-blur sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:p-14">
        <div>
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <h2
            id="demo-title"
            className="mt-4 text-3xl leading-tight font-semibold tracking-tight text-balance text-heading sm:text-4xl"
          >
            {t("title")}
          </h2>
          <p className="mt-3 max-w-lg text-base leading-relaxed text-pretty text-muted-foreground">
            {t("subtitle")}
          </p>

          <ul className="mt-6 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-foreground">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />
                {t(`points.${point}`)}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button
              size="lg"
              className="h-11 rounded-full px-6 shadow-lg shadow-primary/25"
              asChild
            >
              <Link href={appLink("/book-demo")}>
                {t("cta")}
                <ArrowRight aria-hidden />
              </Link>
            </Button>
            <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
              <Clock3 className="size-4" aria-hidden />
              {t("note")}
            </span>
          </div>
        </div>

        {/* Decorative timeline of what happens after a request. */}
        <div className="relative rounded-3xl bg-navy p-6 text-navy-foreground shadow-xl sm:p-8">
          <div
            aria-hidden
            className="absolute -top-16 -end-16 -z-0 size-56 rounded-full bg-primary/40 blur-3xl"
          />
          <p className="relative text-xs font-semibold tracking-wider text-sky-300 uppercase">
            {t("stepsTitle")}
          </p>
          <ol className="relative mt-6 space-y-6">
            {steps.map(({ key, icon: Icon }, index) => (
              <li key={key} className="relative flex gap-4">
                {index < steps.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute top-11 start-5 h-[calc(100%-1.25rem)] w-px bg-white/20"
                  />
                )}
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15">
                  <Icon className="size-5 text-sky-300" aria-hidden />
                </span>
                <div>
                  <p className="font-medium">
                    <span className="me-2 text-white/50 tabular-nums">0{index + 1}</span>
                    {t(`steps.${key}.title`)}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-white/70">
                    {t(`steps.${key}.body`)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
