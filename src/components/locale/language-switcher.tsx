"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/locales";
import { oppositeLocale } from "@/lib/locales";

export function LanguageSwitcher({ locale, path = "" }: { locale: Locale; path?: string }) {
  const other = oppositeLocale(locale);
  const pathname = usePathname();
  const currentPath = path || pathname.replace(/^\/(en|hi)(?=\/|$)/, "") || "/";
  return <div className="language-switcher" aria-label="Language"><span aria-current="page">{locale === "en" ? "English" : "हिंदी"}</span><span aria-hidden="true">|</span><Link href={`/${other}${currentPath}`} onClick={() => { document.cookie = `chargerrr_locale=${other}; Max-Age=31536000; Path=/; SameSite=Lax`; }}>{other === "en" ? "English" : "हिंदी"}</Link></div>;
}
