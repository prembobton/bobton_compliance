/** Plain module: usable from Server and Client Components alike. */

/** The `common.size` messages, as `useTranslations("common.size")` / `getTranslations("common.size")` return them. */
export type SizeMessages = (
  key: "bytes" | "kilobytes" | "megabytes",
  values: { size: number },
) => string;

/** "512 B", "340 KB", "1.2 MB", worded and numbered in the visitor's language. */
export function formatSize(bytes: number, t: SizeMessages): string {
  if (bytes < 1024) return t("bytes", { size: bytes });
  if (bytes < 1024 * 1024) return t("kilobytes", { size: Math.round(bytes / 1024) });
  return t("megabytes", { size: Math.round((bytes / (1024 * 1024)) * 10) / 10 });
}

/**
 * A whole-dirham amount split for display, so the currency can be styled apart from the number: "AED" before
 * "54,000" in English, "د.إ." after it in Arabic. `locale` is next-intl's (`useLocale()` / `getLocale()`).
 */
export function dirhams(value: number, locale: string) {
  const parts = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "AED",
    maximumFractionDigits: 0,
  }).formatToParts(value);
  const currencyAt = parts.findIndex((part) => part.type === "currency");
  const amount = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(value);
  return {
    currency: parts[currencyAt]?.value ?? "AED",
    amount,
    currencyFirst: currencyAt < parts.findIndex((part) => part.type === "integer"),
  };
}
