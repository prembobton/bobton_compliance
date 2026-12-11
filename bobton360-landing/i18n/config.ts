export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/**
 * Remembers the visitor's language (next-intl's default cookie name). Host-only, like every cookie here: each site
 * remembers its own choice. There is no locale in the URL; a first visit is always English.
 */
export const LOCALE_COOKIE = "NEXT_LOCALE";

/** The viewer's IANA time zone, reported by their browser (`TimeZoneSync`). */
export const TIME_ZONE_COOKIE = "TIME_ZONE";
export const defaultTimeZone = "UTC";

/** A time zone the runtime knows (e.g. "Asia/Dubai"); anything else, from a cookie or a browser, is ignored. */
export function isTimeZone(value: unknown): value is string {
  if (typeof value !== "string" || value.length === 0 || value.length > 64) return false;
  try {
    new Intl.DateTimeFormat("en", { timeZone: value });
    return true;
  } catch {
    return false;
  }
}

/** Each language's name in that language, as the language switcher lists it. */
export const localeNames: Record<Locale, string> = { en: "English", ar: "العربية" };

export const isLocale = (value: unknown): value is Locale =>
  typeof value === "string" && (locales as readonly string[]).includes(value);

/**
 * The tag next-intl formats dates, numbers and plurals with. Arabic uses UAE conventions with Latin digits, so
 * amounts, IDs and dates read the same in both languages (browsers disagree on the default digits for plain "ar").
 */
const formattingLocales: Record<Locale, string> = { en: "en", ar: "ar-AE-u-nu-latn" };
export const formattingLocale = (locale: Locale) => formattingLocales[locale];

/** The app locale behind a formatting tag (what `useLocale()` / `getLocale()` return): "ar-AE-u-nu-latn" → "ar". */
export function toLocale(tag: string): Locale {
  const language = tag.split("-")[0];
  return isLocale(language) ? language : defaultLocale;
}

export const localeDirection = (locale: Locale): "ltr" | "rtl" => (locale === "ar" ? "rtl" : "ltr");

/**
 * Named date/time formats for next-intl (`format.dateTime(value, "timestamp")`). Times are rendered in the viewer's
 * time zone (the request config's timeZone, ADR-051) and always name it ("GMT+5:30", "GMT+4"), so a time read out or
 * shared between viewers in India and the UAE is never ambiguous.
 */
export const dateTimeFormats = {
  timestamp: {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    timeZoneName: "short",
  },
} as const satisfies Record<string, Intl.DateTimeFormatOptions>;
