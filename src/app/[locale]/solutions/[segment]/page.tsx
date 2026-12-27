import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/locales";
import { localizedMetadata } from "@/lib/localized-metadata";

const pages = {
  residential: {
    en: { title: "Residential communities", description: "Plan EV charging around shared parking, resident access and the people who manage the property.", heading: "What to clarify for your community", points: ["Who uses the parking spaces, including residents and visitors?", "How will people get access to the charging spaces?", "Who manages the site and can help check its electrical supply?"], next: "Start with the information you have. You can mark anything you still need to check.", cta: "Prepare a site brief" },
    hi: { title: "रेज़िडेंशियल कम्युनिटी", description: "साझा पार्किंग, निवासियों की पहुँच और प्रॉपर्टी का प्रबंधन करने वाले लोगों के हिसाब से EV चार्जिंग की योजना बनाएँ।", heading: "अपनी कम्युनिटी के लिए क्या साफ करें", points: ["पार्किंग का इस्तेमाल कौन करता है—निवासी या मेहमान?", "लोगों को चार्जिंग पार्किंग तक पहुँच कैसे मिलेगी?", "साइट का प्रबंधन कौन करता है और बिजली की जानकारी कौन जाँच सकता है?"], next: "जो जानकारी आपके पास है उससे शुरुआत करें। जिसे जाँचना है, उसे आप अलग से बता सकते हैं।", cta: "साइट की जानकारी तैयार करें" },
  },
  commercial: {
    en: { title: "Commercial properties", description: "Plan workplace, retail and visitor charging around how people use the property and its parking.", heading: "What to clarify for your property", points: ["Will employees, customers, visitors or more than one group use the chargers?", "How long do vehicles usually stay parked?", "Who can confirm the parking layout and available electrical supply?"], next: "A short site brief helps organise these details before a conversation.", cta: "Prepare a site brief" },
    hi: { title: "कमर्शियल प्रॉपर्टी", description: "ऑफिस, रिटेल और मेहमानों की चार्जिंग को प्रॉपर्टी और पार्किंग के इस्तेमाल के हिसाब से प्लान करें।", heading: "अपनी प्रॉपर्टी के लिए क्या साफ करें", points: ["चार्जर का इस्तेमाल कर्मचारी, ग्राहक, मेहमान या इनमें से कई समूह करेंगे?", "गाड़ियाँ आम तौर पर कितनी देर पार्क रहती हैं?", "पार्किंग की व्यवस्था और उपलब्ध बिजली की जानकारी कौन दे सकता है?"], next: "छोटी साइट जानकारी बातचीत से पहले इन बातों को व्यवस्थित करने में मदद करती है।", cta: "साइट की जानकारी तैयार करें" },
  },
  fleet: {
    en: { title: "Fleet operations", description: "Plan depot charging around vehicles, routes, shifts and the time vehicles are parked.", heading: "What to clarify for your fleet", points: ["Which vehicles need to charge, and how many are involved?", "What routes and shift times shape when vehicles return?", "How long can vehicles stay parked, and who can check site power?"], next: "Use the site brief to organise what is known and what needs checking.", cta: "Prepare a fleet site brief" },
    hi: { title: "फ्लीट ऑपरेशन", description: "डिपो चार्जिंग की योजना वाहन, रूट, शिफ्ट और पार्किंग के समय को देखकर बनाएँ।", heading: "अपने फ्लीट के लिए क्या साफ करें", points: ["किन वाहनों को चार्ज करना है और उनकी संख्या कितनी है?", "रूट और शिफ्ट के समय से वाहन कब लौटते हैं?", "वाहन कितनी देर पार्क रह सकते हैं और साइट की बिजली कौन जाँच सकता है?"], next: "साइट की जानकारी से पता करें कि क्या मालूम है और क्या जाँचना बाकी है।", cta: "फ्लीट साइट की जानकारी तैयार करें" },
  },
  enterprise: {
    en: { title: "Enterprise networks", description: "Plan across several sites while keeping local parking, power and ownership differences visible.", heading: "What to clarify across your sites", points: ["Which sites should be considered first, and why?", "What differs in parking, users and electrical information at each site?", "Who makes decisions and manages charging at each location?"], next: "Start with one site or the information you already have, then review what is still missing.", cta: "Prepare a site brief" },
    hi: { title: "एंटरप्राइज़ नेटवर्क", description: "कई साइटों पर योजना बनाते समय हर जगह की पार्किंग, बिजली और जिम्मेदारी के फर्क को साफ रखें।", heading: "अपनी साइटों के लिए क्या साफ करें", points: ["पहले किन साइटों पर विचार करना है और क्यों?", "हर साइट पर पार्किंग, उपयोगकर्ता और बिजली की जानकारी में क्या फर्क है?", "हर जगह निर्णय कौन लेता है और चार्जिंग का प्रबंधन कौन करेगा?"], next: "एक साइट या उपलब्ध जानकारी से शुरुआत करें, फिर देखें कि क्या जानना बाकी है।", cta: "साइट की जानकारी तैयार करें" },
  },
} as const;

type Segment = keyof typeof pages;
function isSegment(value: string): value is Segment { return Object.hasOwn(pages, value); }

export async function generateMetadata({ params }: { params: Promise<{ locale: string; segment: string }> }) {
  const { locale, segment } = await params;
  if (!isLocale(locale) || !isSegment(segment)) return {};
  const page = pages[segment][locale];
  return localizedMetadata(locale, `/solutions/${segment}`, page.title, page.description);
}

export function generateStaticParams() { return Object.keys(pages).flatMap(segment => ["en", "hi"].map(locale => ({ locale, segment }))); }

export default async function SegmentPage({ params }: { params: Promise<{ locale: string; segment: string }> }) {
  const { locale: value, segment } = await params;
  if (!isLocale(value) || !isSegment(segment)) notFound();
  const locale = value as Locale;
  const page = pages[segment][locale];
  return <section className="wrap page-body"><span className="eyebrow">{locale === "hi" ? "समाधान" : "Solution"}</span><h1>{page.title}</h1><p>{page.description}</p><h2>{page.heading}</h2><ul className="page-points">{page.points.map(point => <li key={point}>{point}</li>)}</ul><p>{page.next}</p><Link className="button" href={`/${locale}/tools/site-assessment`}>{page.cta}<span aria-hidden="true">↗</span></Link></section>;
}
