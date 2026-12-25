"use client";
import { useEffect } from "react";
import type { Locale } from "@/lib/locales";

export function DocumentLocale({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = locale === "hi" ? "hi-IN" : "en-IN";
    document.documentElement.dataset.locale = locale;
  }, [locale]);
  return null;
}
