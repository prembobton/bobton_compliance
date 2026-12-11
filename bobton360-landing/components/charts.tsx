import { useLocale } from "next-intl";
import { cn } from "@/lib/utils";

/*
 * Small dependency-free SVG charts that read their colours from the theme tokens, so they follow light / dark
 * mode automatically. Every chart carries an accessible name and, where it shows several values, its numbers are
 * also available as text (a legend or a visually hidden list) — the picture is never the only way to read them.
 */

/** Ring gauge for a 0–100 score; the score sits in the middle as text. */
export function RiskDonut({
  value,
  label,
  className,
  tone = "success",
}: {
  value: number;
  label: string;
  className?: string;
  tone?: "success" | "warning" | "destructive" | "primary";
}) {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, value));
  const strokeClass = {
    success: "stroke-success",
    warning: "stroke-warning",
    destructive: "stroke-destructive",
    primary: "stroke-primary",
  }[tone];

  return (
    <div className={cn("relative", className)} role="img" aria-label={`${label}: ${clamped}/100`}>
      <svg viewBox="0 0 100 100" className="size-full -rotate-90">
        <circle cx="50" cy="50" r={radius} fill="none" strokeWidth="9" className="stroke-muted" />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - clamped / 100)}
          className={strokeClass}
        />
      </svg>
      <div aria-hidden className="absolute inset-0 grid place-content-center text-center">
        <span className="text-3xl font-semibold tracking-tight text-foreground tabular-nums">
          {clamped}
        </span>
        <span className="text-[0.6875rem] text-muted-foreground">/ 100</span>
      </div>
    </div>
  );
}

export type BarDatum = { label: string; value: number; highlight?: boolean };

/**
 * Single-series column chart (one hue — the title names the series, so no legend). Columns have rounded tops on a
 * shared baseline, a recessive grid and a native tooltip per column; the values are repeated in a hidden list.
 */
export function ColumnChart({
  data,
  label,
  className,
  formatValue,
  showAxis = true,
}: {
  data: BarDatum[];
  label: string;
  className?: string;
  formatValue?: (value: number) => string;
  showAxis?: boolean;
}) {
  const locale = useLocale();
  const format = formatValue ?? ((value: number) => value.toLocaleString(locale));
  const max = Math.max(1, ...data.map((d) => d.value));
  const gridLines = [0.25, 0.5, 0.75, 1];

  return (
    <figure className={cn("flex flex-col", className)}>
      <div className="relative min-h-0 flex-1">
        <div aria-hidden className="absolute inset-0 flex flex-col justify-between">
          {gridLines.map((line) => (
            <span key={line} className="border-t border-dashed border-border/80" />
          ))}
          <span className="border-t border-border" />
        </div>
        <ul aria-hidden className="relative flex h-full items-end gap-1.5 px-1 sm:gap-2.5">
          {data.map((d) => (
            <li
              key={d.label}
              className="group relative flex h-full flex-1 items-end"
              title={`${d.label}: ${format(d.value)}`}
            >
              <span
                className={cn(
                  "mx-auto w-full max-w-10 rounded-t-[4px] transition-opacity group-hover:opacity-80",
                  d.highlight ? "bg-primary" : "bg-primary/35 dark:bg-primary/45",
                )}
                style={{ height: `${Math.max(2, (d.value / max) * 100)}%` }}
              />
              <span className="pointer-events-none absolute -top-7 left-1/2 z-10 hidden -translate-x-1/2 rounded-md bg-popover px-1.5 py-0.5 text-[0.6875rem] font-medium whitespace-nowrap text-popover-foreground shadow-md ring-1 ring-border group-hover:block">
                {format(d.value)}
              </span>
            </li>
          ))}
        </ul>
      </div>
      {showAxis && (
        <div aria-hidden className="mt-2 flex gap-1.5 px-1 sm:gap-2.5">
          {data.map((d) => (
            <span
              key={d.label}
              className="min-w-0 flex-1 text-center text-[0.6875rem] text-muted-foreground"
            >
              {d.label}
            </span>
          ))}
        </div>
      )}
      <figcaption className="sr-only">
        {label}: {data.map((d) => `${d.label} ${format(d.value)}`).join(", ")}
      </figcaption>
    </figure>
  );
}

export type Segment = {
  label: string;
  value: number;
  tone: "success" | "warning" | "destructive" | "critical" | "primary" | "muted";
};

const segmentFill: Record<Segment["tone"], string> = {
  success: "bg-success",
  warning: "bg-warning",
  destructive: "bg-destructive",
  critical: "bg-critical",
  primary: "bg-primary",
  muted: "bg-subtle-foreground",
};

/**
 * Part-to-whole bar (e.g. customers by risk rating) with a legend that always shows label, count and share — the
 * status colours are never the only signal.
 */
export function SegmentBar({
  segments,
  label,
  className,
}: {
  segments: Segment[];
  label: string;
  className?: string;
}) {
  const locale = useLocale();
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;

  return (
    <div className={className}>
      <div
        role="img"
        aria-label={`${label}: ${segments.map((s) => `${s.label} ${s.value}`).join(", ")}`}
        className="flex h-3 gap-0.5 overflow-hidden rounded-full"
      >
        {segments.map((s) => (
          <span
            key={s.label}
            title={`${s.label}: ${s.value.toLocaleString(locale)}`}
            className={cn("h-full first:rounded-s-full last:rounded-e-full", segmentFill[s.tone])}
            style={{ width: `${(s.value / total) * 100}%` }}
          />
        ))}
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
        {segments.map((s) => (
          <li key={s.label} className="flex items-center gap-2 text-sm">
            <span
              aria-hidden
              className={cn("size-2.5 shrink-0 rounded-full", segmentFill[s.tone])}
            />
            <span className="min-w-0 flex-1 truncate text-muted-foreground">{s.label}</span>
            <span className="font-medium text-foreground tabular-nums">
              {s.value.toLocaleString(locale)}
            </span>
            <span className="w-10 text-end text-xs text-muted-foreground tabular-nums">
              {Math.round((s.value / total) * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Two-series area/line trend (e.g. alerts raised vs closed) with legend, gridlines and a hidden data list. */
export function TrendChart({
  labels,
  series,
  label,
  className,
}: {
  labels: string[];
  series: { name: string; values: number[]; tone: "primary" | "success" }[];
  label: string;
  className?: string;
}) {
  const width = 600;
  const height = 200;
  const max = Math.max(1, ...series.flatMap((s) => s.values)) * 1.15;
  const x = (i: number) => (labels.length <= 1 ? 0 : (i / (labels.length - 1)) * width);
  const y = (v: number) => height - (v / max) * height;
  const stroke = { primary: "stroke-primary", success: "stroke-success" };
  const fill = { primary: "fill-primary/10", success: "fill-success/0" };
  const dot = { primary: "bg-primary", success: "bg-success" };

  return (
    <figure className={className}>
      <ul className="mb-3 flex flex-wrap gap-4">
        {series.map((s) => (
          <li key={s.name} className="flex items-center gap-2 text-xs text-muted-foreground">
            <span aria-hidden className={cn("h-0.5 w-4 rounded-full", dot[s.tone])} />
            {s.name}
          </li>
        ))}
      </ul>
      <div className="relative">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="none"
          className="h-56 w-full overflow-visible"
          aria-hidden
        >
          {[0.25, 0.5, 0.75].map((g) => (
            <line
              key={g}
              x1="0"
              x2={width}
              y1={height * g}
              y2={height * g}
              className="stroke-border"
              strokeDasharray="4 4"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          <line
            x1="0"
            x2={width}
            y1={height}
            y2={height}
            className="stroke-border"
            vectorEffect="non-scaling-stroke"
          />
          {series.map((s) => {
            const points = s.values.map((v, i) => `${x(i)},${y(v)}`).join(" ");
            return (
              <g key={s.name}>
                <polygon
                  points={`0,${height} ${points} ${width},${height}`}
                  className={fill[s.tone]}
                />
                <polyline
                  points={points}
                  fill="none"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  className={stroke[s.tone]}
                />
              </g>
            );
          })}
        </svg>
        {/* Hover targets: one column per point, wider than the marks. */}
        <div className="absolute inset-0 flex">
          {labels.map((l, i) => (
            <div key={l} className="group relative flex-1">
              <span className="absolute inset-y-0 left-1/2 hidden w-px bg-border group-hover:block" />
              <div className="pointer-events-none absolute top-0 left-1/2 z-10 hidden -translate-x-1/2 rounded-lg bg-popover px-2.5 py-1.5 text-xs whitespace-nowrap text-popover-foreground shadow-lg ring-1 ring-border group-hover:block">
                <div className="font-medium">{l}</div>
                {series.map((s) => (
                  <div key={s.name} className="flex items-center gap-1.5 text-muted-foreground">
                    <span aria-hidden className={cn("size-1.5 rounded-full", dot[s.tone])} />
                    {s.name}:{" "}
                    <span className="font-medium text-foreground tabular-nums">{s.values[i]}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div aria-hidden className="mt-2 flex justify-between text-[0.6875rem] text-muted-foreground">
        {labels.map((l, i) =>
          i % Math.ceil(labels.length / 7) === 0 || i === labels.length - 1 ? (
            <span key={l}>{l}</span>
          ) : null,
        )}
      </div>
      <figcaption className="sr-only">
        {label}.{" "}
        {series
          .map((s) => `${s.name}: ${s.values.map((v, i) => `${labels[i]} ${v}`).join(", ")}`)
          .join(". ")}
      </figcaption>
    </figure>
  );
}
