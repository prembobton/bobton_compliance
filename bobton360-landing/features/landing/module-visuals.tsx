import { cn } from "@/lib/utils";
import { CircleCheck, Loader2, TriangleAlert } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ColumnChart } from "@/components/charts";

/** Illustrations inside the module cards on the landing page (sample values, decorative but labelled). */

export async function KycVisual() {
  const t = await getTranslations("landing.modules.kyc");
  const steps = [
    { key: "licence", done: true },
    { key: "ubo", done: true },
    { key: "screening", done: true },
    { key: "risk", done: false },
  ] as const;

  return (
    <div className="rounded-2xl border bg-card p-4 shadow-lg shadow-navy/5 dark:shadow-black/20">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden
            className="grid size-10 shrink-0 place-items-center rounded-xl bg-navy text-sm font-semibold text-navy-foreground"
          >
            AN
          </span>
          <div className="min-w-0">
            <p className="text-[0.6875rem] text-muted-foreground">{t("applicant")}</p>
            <p className="truncate text-sm font-semibold text-foreground">{t("company")}</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-warning/45 bg-warning-soft px-2 py-0.5 text-[0.6875rem] font-medium text-foreground">
          <TriangleAlert className="size-3 text-warning" aria-hidden />
          {t("riskMedium")}
        </span>
      </div>
      <ol className="mt-4 space-y-2.5">
        {steps.map(({ key, done }) => (
          <li key={key} className="flex items-center gap-2.5 text-sm">
            {done ? (
              <CircleCheck className="size-4 text-success" aria-hidden />
            ) : (
              <Loader2
                className="size-4 animate-spin text-primary motion-reduce:animate-none"
                aria-hidden
              />
            )}
            <span className={cn("flex-1", done ? "text-foreground" : "text-muted-foreground")}>
              {t(`steps.${key}`)}
            </span>
            {!done && <span className="text-xs text-primary">{t("inProgress")}</span>}
          </li>
        ))}
      </ol>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted">
        <div className="h-full w-3/4 rounded-full bg-primary" />
      </div>
    </div>
  );
}

export async function TransactionsVisual() {
  const t = await getTranslations("landing.modules.transactions");
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const values = [12, 18, 9, 24, 15, 7, 11];

  return (
    <div className="space-y-3">
      <div className="rounded-2xl border bg-card p-4 shadow-lg shadow-navy/5 dark:shadow-black/20">
        <ColumnChart
          className="h-32"
          label={t("chart")}
          data={days.map((label, i) => ({ label, value: values[i]!, highlight: i === 3 }))}
        />
      </div>
      <div className="flex items-center gap-3 rounded-2xl border border-destructive/30 bg-card p-3 shadow-lg shadow-navy/5 dark:shadow-black/20">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-destructive-soft">
          <TriangleAlert className="size-4 text-destructive" aria-hidden />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-medium text-foreground">
            {t("flaggedTxn")}
          </span>
          <span className="block truncate text-xs text-muted-foreground">{t("flaggedMeta")}</span>
        </span>
      </div>
    </div>
  );
}

export async function AlertsVisual() {
  const t = await getTranslations("landing.modules.alerts");
  const rows = [
    { key: "open", value: 24, width: "w-[80%]", bar: "bg-primary" },
    { key: "investigating", value: 13, width: "w-[45%]", bar: "bg-warning" },
    { key: "escalated", value: 4, width: "w-[15%]", bar: "bg-destructive" },
  ] as const;
  return (
    <ul className="space-y-3">
      {rows.map((row) => (
        <li key={row.key}>
          <div className="mb-1 flex justify-between text-xs">
            <span className="text-muted-foreground">{t(row.key)}</span>
            <span className="font-medium text-foreground tabular-nums">{row.value}</span>
          </div>
          <div className="h-2 rounded-full bg-muted">
            <div className={cn("h-full rounded-full", row.width, row.bar)} />
          </div>
        </li>
      ))}
    </ul>
  );
}
