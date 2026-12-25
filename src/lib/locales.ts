export const locales = ["en", "hi"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function formatINR(value: number, locale: Locale = "en") {
  const amount = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(Math.max(0, Math.round(value)));
  return locale === "hi" ? `₹${amount}` : `₹${amount}`;
}

export function formatLakhs(value: number, locale: Locale = "en") {
  if (value >= 10000000) return `₹${(value / 10000000).toLocaleString("en-IN", { maximumFractionDigits: 1 })} ${locale === "hi" ? "करोड़" : "crore"}`;
  if (value >= 100000) return `₹${(value / 100000).toLocaleString("en-IN", { maximumFractionDigits: 1 })} ${locale === "hi" ? "लाख" : "lakh"}`;
  return formatINR(value, locale);
}

export function oppositeLocale(locale: Locale): Locale { return locale === "en" ? "hi" : "en"; }
