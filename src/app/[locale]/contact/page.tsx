import { notFound } from "next/navigation";
import { InfoPage } from "@/components/locale/info-page";
import { pageMetadata } from "@/lib/localized-metadata";

export const generateMetadata = pageMetadata("/contact", {
  en: ["Contact Chargerrr","Share your EV charging site, fleet or partnership enquiry with Chargerrr."],
  hi: ["Chargerrr से संपर्क करें","अपनी EV चार्जिंग साइट, फ्लीट या साझेदारी की जानकारी Chargerrr को भेजें।"],
});
import { isLocale, type Locale } from "@/lib/locales";
export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) { const { locale: value } = await params; if (!isLocale(value)) notFound(); return <InfoPage locale={value as Locale} kind="contact" />; }
