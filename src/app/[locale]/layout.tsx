import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LanguageSwitcher } from "@/components/locale/language-switcher";
import { DocumentLocale } from "@/components/locale/document-locale";
import { getContent } from "@/lib/content";
import { localizedMetadata } from "@/lib/localized-metadata";
import { isLocale, locales, type Locale } from "@/lib/locales";

export function generateStaticParams() { return locales.map(locale => ({ locale })); }

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: value } = await params;
  if (!isLocale(value)) return {};
  const locale = value as Locale;
  return localizedMetadata(locale, "", locale === "hi" ? "EV चार्जिंग इंफ्रास्ट्रक्चर" : "EV charging infrastructure", getContent(locale).hero.body);
}

export default async function LocaleLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale: value } = await params;
  if (!isLocale(value)) notFound();
  const locale = value as Locale;
  const t = getContent(locale);
  return <>
    <DocumentLocale locale={locale} />
    <div className="locale-shell" lang={locale === "hi" ? "hi-IN" : "en-IN"}>
      <a className="skip" href="#main">{locale === "hi" ? "मुख्य सामग्री पर जाएँ" : "Skip to content"}</a>
      <header className="site-header"><nav className="nav wrap" aria-label={locale === "hi" ? "मुख्य नेविगेशन" : "Main navigation"}>
        <Link className="brand" href={`/${locale}`}><img className="brand-logo" src="/chargerrr-mark.png" alt="" aria-hidden="true" width="36" height="36" /><span>Chargerrr</span></Link>
        <div className="nav-links">
          <Link href={`/${locale}/#solutions`}>{t.nav.solutions}</Link><Link href={`/${locale}/ev-chargers`}>{t.nav.chargers}</Link><Link href={`/${locale}/tools`}>{t.nav.tools}</Link><Link href={`/${locale}/investments`}>{t.nav.investments}</Link><Link href={`/${locale}/partners`}>{t.nav.partners}</Link><LanguageSwitcher locale={locale}/><Link className="button" href={`/${locale}/tools/site-assessment`}>{t.hero.primary}<span aria-hidden="true">↗</span></Link>
          <details className="menu"><summary>{locale === "hi" ? "मेन्यू" : "Menu"}<span aria-hidden="true">☰</span></summary><div className="menu-panel"><Link href={`/${locale}/#solutions`}>{t.nav.solutions}</Link><Link href={`/${locale}/ev-chargers`}>{t.nav.chargers}</Link><Link href={`/${locale}/tools`}>{t.nav.tools}</Link><Link href={`/${locale}/investments`}>{t.nav.investments}</Link><Link href={`/${locale}/partners`}>{t.nav.partners}</Link></div></details>
        </div>
      </nav></header>
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="footer"><div className="wrap"><div className="footer-top"><div><Link className="brand" href={`/${locale}`}><img className="brand-logo" src="/chargerrr-mark.png" alt="" aria-hidden="true" width="40" height="40" /><span>Chargerrr</span></Link><p className="footer-copy">{t.footer}</p></div><nav className="footer-links" aria-label={locale === "hi" ? "फुटर" : "Footer"}><Link href={`/${locale}/ev-chargers`}>{t.nav.chargers}</Link><Link href={`/${locale}/tools`}>{t.nav.tools}</Link><Link href={`/${locale}/investments`}>{t.nav.investments}</Link><Link href={`/${locale}/partners`}>{t.nav.partners}</Link><Link href={`/${locale}/privacy`}>{locale === "hi" ? "गोपनीयता" : "Privacy"}</Link></nav></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Zappkraft Mobility Private Limited</span><span>{locale === "hi" ? "उत्पाद और संपर्क विवरण समीक्षा के अधीन हैं।" : "Product and contact details are under review."}</span></div></div></footer>
    </div>
  </>;
}
