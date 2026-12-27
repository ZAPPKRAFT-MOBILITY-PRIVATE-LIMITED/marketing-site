import { notFound } from "next/navigation";
import { InfoPage } from "@/components/locale/info-page";
import { pageMetadata } from "@/lib/localized-metadata";

export const generateMetadata = pageMetadata("/contact", {
  en: ["Contact Chargerrr","Share your EV charging site, fleet or partnership enquiry with Chargerrr."],
  hi: ["Chargerrr से संपर्क करें","अपनी EV चार्जिंग साइट, फ्लीट या साझेदारी की जानकारी Chargerrr को भेजें।"],
});
import { isLocale, type Locale } from "@/lib/locales";
import { toolContent } from "@/lib/tool-content";
export default async function ContactPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ assessment?: string | string[] }> }) {
  const { locale: value } = await params;
  if (!isLocale(value)) notFound();
  const locale = value as Locale;
  const rawAnswers = (await searchParams).assessment;
  const answers = Array.isArray(rawAnswers) ? rawAnswers : rawAnswers ? [rawAnswers] : [];
  const t = toolContent[locale].assessment;
  const initialMessage = answers.length === t.steps.length && answers.every(answer => answer === "known" || answer === "unsure")
    ? `${locale === "hi" ? "साइट की शुरुआती जानकारी:" : "Site brief:"}\n${t.steps.map((label, index) => `${label}: ${answers[index] === "known" ? t.known : t.unsure}`).join("\n")}`
    : undefined;
  return <InfoPage locale={locale} kind="contact" initialMessage={initialMessage} />;
}
