import type { Metadata } from "next";
import { isLocale, type Locale } from "./locales";

type Translations = Readonly<Record<Locale, readonly [title: string, description: string]>>;

export function localizedMetadata(locale: Locale, path: string, title: string, description: string): Metadata {
  const canonical = `/${locale}${path}`;
  return {
    title,
    description,
    alternates: { canonical, languages: { "en-IN": `/en${path}`, "hi-IN": `/hi${path}`, "x-default": `/en${path}` } },
    openGraph: { type: "website", siteName: "Chargerrr", title, description, url: canonical, locale: locale === "hi" ? "hi_IN" : "en_IN" },
  };
}

export function pageMetadata(path: string, translations: Translations) {
  return async ({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> => {
    const { locale } = await params;
    return isLocale(locale) ? localizedMetadata(locale, path, ...translations[locale]) : {};
  };
}
