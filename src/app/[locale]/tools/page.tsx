import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/localized-metadata";

export const generateMetadata = pageMetadata("/tools", {
  en: ["EV charging planning tools","Estimate charging time and organise a first site brief."],
  hi: ["EV चार्जिंग प्लानिंग टूल","चार्जिंग का समय आँकें और साइट की शुरुआती जानकारी व्यवस्थित करें।"],
});
import { isLocale, type Locale } from "@/lib/locales";
export default async function ToolsPage({ params }: { params: Promise<{ locale: string }> }) { const { locale: value } = await params; if (!isLocale(value)) notFound(); const locale = value as Locale; const t = getContent(locale); return <section className="wrap page-body tool-index"><span className="eyebrow">{locale === "hi" ? "इंटरैक्टिव टूल्स" : "Interactive tools"}</span><h1>{t.toolsTitle}</h1><p>{t.toolsBody}</p><div className="bento">{t.tools.map(([title, copy, slug]) => <Link className="solution-card" href={`/${locale}/tools/${slug}`} key={slug}><h2>{title}</h2><p>{copy}</p><span className="card-arrow" aria-hidden="true">↗</span></Link>)}</div></section>; }
