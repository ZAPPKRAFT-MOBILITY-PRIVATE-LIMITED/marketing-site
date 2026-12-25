import { notFound } from "next/navigation";
import { SiteAssessment } from "@/components/locale/site-assessment";
import { InstallationJourney } from "@/components/locale/installation-journey";
import { pageMetadata } from "@/lib/localized-metadata";

export const generateMetadata = pageMetadata("/tools/site-assessment", {
  en: ["EV charging site assessment","Organise a first site brief and explore the five steps to commissioning."],
  hi: ["EV चार्जिंग साइट असेसमेंट","साइट की शुरुआती जानकारी व्यवस्थित करें और चार्जिंग शुरू करने के पाँच चरण समझें।"],
});
import { isLocale, type Locale } from "@/lib/locales";
export default async function SiteAssessmentPage({ params }: { params: Promise<{ locale: string }> }) { const { locale: value } = await params; if (!isLocale(value)) notFound(); const locale = value as Locale; return <section className="wrap page-body"><span className="eyebrow">{locale === "hi" ? "साइट टूल" : "Site tool"}</span><h1>{locale === "hi" ? "साइट की पहली जानकारी व्यवस्थित करें।" : "Organise your first site brief."}</h1><p>{locale === "hi" ? "छोटे सवालों के साथ समझें कि अगली बातचीत के लिए क्या जानकारी चाहिए।" : "Use short questions to understand what information the next conversation needs."}</p><SiteAssessment locale={locale}/><InstallationJourney locale={locale}/></section>; }
