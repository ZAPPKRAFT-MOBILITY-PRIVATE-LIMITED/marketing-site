import { notFound } from "next/navigation";
import { InfoPage } from "@/components/locale/info-page";
import { pageMetadata } from "@/lib/localized-metadata";

export const generateMetadata = pageMetadata("/about", {
  en: ["About Chargerrr","Learn about Chargerrr and Zappkraft Mobility Private Limited."],
  hi: ["Chargerrr के बारे में","Chargerrr और Zappkraft Mobility Private Limited के बारे में जानें।"],
});
import { isLocale, type Locale } from "@/lib/locales";
export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) { const { locale: value } = await params; if (!isLocale(value)) notFound(); return <InfoPage locale={value as Locale} kind="about" />; }
