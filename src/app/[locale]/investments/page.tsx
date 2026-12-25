import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import { investmentContent, portfolioInputs } from "@/lib/investment-content";
import { pageMetadata } from "@/lib/localized-metadata";

export const generateMetadata = pageMetadata("/investments", {
  en: ["EV infrastructure investment education","Explore an illustrative allocation across five EV charging sites and review the risks."],
  hi: ["EV चार्जिंग इंफ्रास्ट्रक्चर में निवेश की जानकारी","पाँच EV चार्जिंग साइटों में रकम के बँटवारे का उदाहरण और निवेश के जोखिम देखें।"],
});
import { formatLakhs, isLocale } from "@/lib/locales";

export default async function Investments({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getContent(locale);
  const copy = investmentContent[locale].allocation;
  const { capital, locations } = portfolioInputs;
  const total = formatLakhs(capital, locale);
  const amount = formatLakhs(capital / locations, locale);

  return (
    <section className="wrap page-body">
      <span className="eyebrow">{t.nav.investments}</span>
      <h1>{t.investmentTitle}</h1><p>{t.investmentBody}</p>
      <figure className="allocation">
        <figcaption>
          <span className="eyebrow">{copy.eyebrow}</span>
          <h2>{copy.title.replace("{capital}", total)}</h2>
          <p>{copy.note}</p>
        </figcaption>
        <div className="allocation-graphic">
          <ol className="allocation-strip">
            {Array.from({ length: locations }, (_, index) => (
              <li key={index}><span>{copy.site} {index + 1}</span><strong>{amount}</strong></li>
            ))}
          </ol>
          <details className="education-details">
            <summary>{copy.breakdown}</summary>
            <p>{copy.calculation.replace("{capital}", total).replace("{locations}", String(locations)).replace("{amount}", amount)}</p>
          </details>
        </div>
      </figure>
      <p className="risk-note">{t.risk}</p>
      <Link className="button" href={`/${locale}/investments/calculator`}>{copy.calculator}<span aria-hidden="true">↗</span></Link>
    </section>
  );
}
