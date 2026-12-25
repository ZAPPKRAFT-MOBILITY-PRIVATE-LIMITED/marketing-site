import Link from "next/link";
import type { Locale } from "@/lib/locales";
import { infoContent, type InfoPageKind } from "@/lib/status-content";
import { ContactForm } from "@/components/locale/contact-form";

export function InfoPage({ locale, kind }: { locale: Locale; kind: InfoPageKind }) {
  const page = infoContent[kind][locale];
  return <section className="wrap info-page"><span className="eyebrow">{page.eyebrow}</span><h1>{page.title}</h1><p className="info-intro">{page.description}</p><div className="info-layout"><div><h2>{page.section}</h2><p>{page.body}</p>{page.action && <Link className="button" href={`/${locale}/tools/site-assessment`}>{page.action}<span aria-hidden="true">↗</span></Link>}</div><aside className="side-note"><span>{locale === "hi" ? "वर्तमान स्थिति" : "Current status"}</span><p>{page.note}</p></aside></div>{kind === "contact" && <div className="contact-form-wrap"><h2>{locale === "hi" ? "अपनी जानकारी साझा करें" : "Share your requirements"}</h2><ContactForm locale={locale}/></div>}</section>;
}
