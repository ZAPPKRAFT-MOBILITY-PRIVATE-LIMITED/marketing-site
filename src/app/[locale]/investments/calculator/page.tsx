import Link from "next/link";
import { notFound } from "next/navigation";
import { ComparisonBars } from "@/components/locale/comparison-bars";
import { portfolioExample } from "@/lib/finance";
import { investmentContent, portfolioInputs } from "@/lib/investment-content";
import { pageMetadata } from "@/lib/localized-metadata";
import { formatINR, isLocale } from "@/lib/locales";

export const generateMetadata = pageMetadata("/investments/calculator", {
  en: ["Illustrative EV charging cash-flow example", "See the assumptions, basic energy calculation and costs in a simplified EV charging station cash-flow example."],
  hi: ["EV चार्जिंग नकदी का उदाहरण", "सरल EV चार्जिंग स्टेशन नकदी उदाहरण की मान्यताएँ, बिजली की गणना और खर्च देखें।"],
});

export default async function InvestmentCalculator({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = investmentContent[locale].cash;
  const result = portfolioExample(portfolioInputs);
  const values = [result.revenue, result.runningCosts, result.reserve, result.cashBeforeExcludedCosts];
  const percent = new Intl.NumberFormat(locale === "hi" ? "hi-IN" : "en-IN", { style: "percent" });
  const { chargerKw, utilization, tariff, electricityCost, operatingCosts, reservePercent } = portfolioInputs;
  const assumptions = [`${chargerKw} kW`, percent.format(utilization), `${formatINR(tariff, locale)}/kWh`, `${formatINR(electricityCost, locale)}/kWh`, formatINR(operatingCosts, locale), percent.format(reservePercent)];

  return (
    <article className="wrap page-body investment-page">
      <header className="investment-intro">
        <span className="eyebrow">{t.eyebrow}</span>
        <h1>{t.title}</h1><p>{t.intro}</p>
      </header>
      <figure className="cash-flow">
        <figcaption><h2>{t.comparison}</h2></figcaption>
        <ComparisonBars label={t.comparison} rows={t.labels.map((label, index) => ({ label, value: Math.max(0, values[index]), text: formatINR(values[index], locale) }))} />
        <details className="education-details">
          <summary>{t.assumptions}</summary>
          <dl className="assessment-summary">{t.inputs.map((label, index) => <div key={label}><dt>{label}</dt><dd>{assumptions[index]}</dd></div>)}</dl>
          <p className="investment-formula">{t.formula}</p>
        </details>
      </figure>
      <p className="risk-note">{t.warning}</p>
      <p className="investment-risk-copy">{t.risk}</p>
      <Link className="investment-back" href={`/${locale}/investments`}>{locale === "hi" ? "निवेश की जानकारी पर वापस जाएँ" : "Back to investment education"}</Link>
    </article>
  );
}
