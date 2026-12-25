import { notFound } from "next/navigation";
import { ChargingCalculator } from "@/components/locale/calculator";
import { pageMetadata } from "@/lib/localized-metadata";

export const generateMetadata = pageMetadata("/tools/calculator", {
  en: ["Charging-time calculator","Estimate charging time from battery capacity, charge level and power limits."],
  hi: ["चार्जिंग समय का कैलकुलेटर","बैटरी क्षमता, चार्ज स्तर और पावर सीमा से चार्जिंग समय का अनुमान लगाएँ।"],
});
import { isLocale, type Locale } from "@/lib/locales";
export default async function CalculatorPage({ params }: { params: Promise<{ locale: string }> }) { const { locale: value } = await params; if (!isLocale(value)) notFound(); const locale = value as Locale; return <section className="wrap page-body"><span className="eyebrow">{locale === "hi" ? "चार्जिंग टूल" : "Charging tool"}</span><h1>{locale === "hi" ? "चार्जिंग का समय समझें।" : "Understand charging time."}</h1><p>{locale === "hi" ? "बैटरी और पावर की जानकारी डालकर एक आसान अनुमान देखें।" : "Enter the battery and power details to see a simple estimate."}</p><ChargingCalculator locale={locale}/></section>; }
