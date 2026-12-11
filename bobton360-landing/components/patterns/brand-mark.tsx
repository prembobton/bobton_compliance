import Image from "next/image";

import { cn } from "@/lib/utils";

/** The brand artwork in `public/brand/`, with its intrinsic size (the rendered height comes from `size`). */
const LOGO = {
  light: "/brand/bobton-logo.svg",
  dark: "/brand/bobton-logo-dark.svg",
  width: 1533,
  height: 334,
};
const MARK = {
  light: "/brand/bobton-mark.svg",
  dark: "/brand/bobton-mark-dark.svg",
  width: 310,
  height: 334,
};

/**
 * The Bobton logo, served from `public/brand/`: the mark, then the "BOBTON" wordmark and tagline. The white variant
 * shows in dark mode (or always, with `tone="inverse"` on Deep Navy backgrounds); the blue and green accents stay.
 * The sidebar, which is dark in both themes, uses `tone="inverse"`. `compact` shows the mark alone (collapsed
 * sidebar). `label` is the accessible name. The height sets the size (the width follows): 48px, 56px from `sm` up
 * (page headers of the auth screens); `size="md"` (40px on phones, 48px from `sm` up) for top navigation bars;
 * `size="sm"` (36px) for narrow places such as the sidebar.
 */
export function BrandMark({
  className,
  label = "Bobton360",
  compact = false,
  size = "default",
  tone = "default",
}: {
  className?: string;
  label?: string;
  compact?: boolean;
  size?: "default" | "md" | "sm";
  /** "inverse" for use on Deep Navy backgrounds. */
  tone?: "default" | "inverse";
}) {
  const art = compact ? MARK : LOGO;
  const imageClass = cn(
    "w-auto shrink-0",
    { default: "h-12 sm:h-14", md: "h-10 sm:h-12", sm: "h-9" }[size],
    className,
  );

  if (tone === "inverse") {
    return (
      <Image
        src={art.dark}
        alt={label}
        width={art.width}
        height={art.height}
        className={cn("block", imageClass)}
      />
    );
  }

  return (
    <>
      <Image
        src={art.light}
        alt={label}
        width={art.width}
        height={art.height}
        className={cn("block dark:hidden", imageClass)}
      />
      <Image
        src={art.dark}
        alt={label}
        width={art.width}
        height={art.height}
        className={cn("hidden dark:block", imageClass)}
      />
    </>
  );
}

export function BrandMonogram({
  letter,
  inverse = false,
  className,
}: {
  letter: string;
  inverse?: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-xl text-sm font-bold shadow-xs",
        inverse ? "bg-white text-[var(--palette-navy)]" : "bg-navy text-white",
        className,
      )}
    >
      <span className="absolute -top-2 -end-2 size-5 rounded-full bg-primary" />
      <span className="relative">{letter.toUpperCase()}</span>
    </span>
  );
}
