import { notFound } from "next/navigation";
import { InfoPage } from "@/components/locale/info-page";
import { pageMetadata } from "@/lib/localized-metadata";

export const generateMetadata = pageMetadata("/privacy", {
  en: ["Privacy information","Review Chargerrr’s privacy information for website visitors and enquiries."],
  hi: ["गोपनीयता की जानकारी","वेबसाइट और पूछताछ से जुड़ी Chargerrr की गोपनीयता जानकारी पढ़ें।"],
});
import { isLocale, type Locale } from "@/lib/locales";
export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) { const { locale: value } = await params; if (!isLocale(value)) notFound(); return <InfoPage locale={value as Locale} kind="privacy" />; }
