import { notFound } from "next/navigation";
import { InfoPage } from "@/components/locale/info-page";
import { pageMetadata } from "@/lib/localized-metadata";

export const generateMetadata = pageMetadata("/contact", {
  en: ["Contact Chargerrr","Review a site brief and check the current status of Chargerrr enquiries."],
  hi: ["Chargerrr से संपर्क करें","साइट की शुरुआती जानकारी देखें और Chargerrr enquiry की मौजूदा स्थिति जानें।"],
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
  const valid = answers.length === t.steps.length && answers.every(answer => answer === "known" || answer === "unsure");
  const initialMessage = valid
    ? `${locale === "hi" ? "साइट की शुरुआती जानकारी:" : "Site brief:"}\n${t.steps.map((label, index) => `${label}: ${answers[index] === "known" ? t.known : t.unsure}`).join("\n")}`
    : undefined;
  return <InfoPage locale={locale} kind="contact" initialMessage={initialMessage} />;
}
