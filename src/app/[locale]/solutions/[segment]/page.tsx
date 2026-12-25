import { notFound } from "next/navigation"; import { isLocale, type Locale } from "@/lib/locales";
import { localizedMetadata } from "@/lib/localized-metadata";

const labels = { residential: ["Residential communities", "रेज़िडेंशियल कम्युनिटी"], commercial: ["Commercial properties", "कमर्शियल प्रॉपर्टी"], fleet: ["Fleet operations", "फ्लीट ऑपरेशन"], enterprise: ["Enterprise networks", "एंटरप्राइज़ नेटवर्क"] } as const;
const descriptions = {
  residential: ["Plan EV charging for residents, visitor access and shared parking.", "निवासियों, मेहमानों और साझा पार्किंग के लिए EV चार्जिंग की योजना बनाएँ।"],
  commercial: ["Explore EV charging for workplace, retail and visitor parking.", "ऑफ़िस, रिटेल और मेहमानों की पार्किंग के लिए EV चार्जिंग समझें।"],
  fleet: ["Plan depot charging around vehicles, routes and parking time.", "वाहनों, रूट और पार्किंग के समय के हिसाब से डिपो चार्जिंग की योजना बनाएँ।"],
  enterprise: ["Understand EV charging considerations across enterprise sites.", "एंटरप्राइज़ की कई साइटों पर EV चार्जिंग की ज़रूरतें समझें।"],
} as const;

function isSegment(value: string): value is keyof typeof labels {
  return Object.hasOwn(labels, value);
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; segment: string }> }) {
  const { locale, segment } = await params;
  if (!isLocale(locale) || !isSegment(segment)) return {};
  const index = locale === "hi" ? 1 : 0;
  return localizedMetadata(locale, `/solutions/${segment}`, labels[segment][index], descriptions[segment][index]);
}

export function generateStaticParams() { return Object.keys(labels).flatMap(segment => ["en", "hi"].map(locale => ({ locale, segment }))); }
export default async function SegmentPage({ params }: { params: Promise<{ locale: string; segment: string }> }) { const { locale, segment } = await params; if (!isLocale(locale) || !isSegment(segment)) notFound(); const title = labels[segment][locale === "hi" ? 1 : 0]; return <section className="wrap page-body"><span className="eyebrow">{locale === "hi" ? "समाधान" : "Solution"}</span><h1>{title}</h1><p>{locale === "hi" ? "सही चार्जिंग योजना जगह, उपयोगकर्ताओं, पार्किंग, बिजली और रोज़मर्रा के काम को साथ देखकर बनती है।" : "A useful charging plan considers the place, its users, parking, power and the operating day together."}</p><div className="page-points"><p>01 · {locale === "hi" ? "जगह और उपयोग का संदर्भ समझें" : "Understand the site and use context"}</p><p>02 · {locale === "hi" ? "वाहन, पार्किंग और बिजली की ज़रूरत देखें" : "Review vehicle, parking and electrical needs"}</p><p>03 · {locale === "hi" ? "अगला कदम और ज़िम्मेदारियाँ साफ करें" : "Make the next step and responsibilities clear"}</p></div></section>; }
