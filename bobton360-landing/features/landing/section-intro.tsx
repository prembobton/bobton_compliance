import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/** Small pill label above a section heading ("• Modules"). */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-xs",
        className,
      )}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-primary" />
      {children}
    </span>
  );
}

/** Centred eyebrow + heading + supporting line that opens each landing section. */
export function SectionIntro({
  eyebrow,
  title,
  subtitle,
  id,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** Id for the heading, so the section can be labelled by it. */
  id: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2
        id={id}
        className="mt-4 text-3xl leading-tight font-semibold tracking-tight text-balance text-heading sm:text-4xl"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground">
          {subtitle}
        </p>
      )}
    </div>
  );
}

/** Soft Professional Blue glow behind a section (decorative). */
export function Glow({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute -z-10 rounded-full bg-primary/15 blur-3xl dark:bg-primary/25",
        className,
      )}
    />
  );
}
