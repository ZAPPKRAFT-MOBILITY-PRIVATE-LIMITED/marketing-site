import { notFound } from "next/navigation";
import { ComparisonBars } from "@/components/locale/comparison-bars";
import { portfolioExample } from "@/lib/finance";
import { investmentContent, portfolioInputs } from "@/lib/investment-content";
import { pageMetadata } from "@/lib/localized-metadata";

export const generateMetadata = pageMetadata("/investments/calculator", {
  en: ["Illustrative charging site cash flow","Compare hypothetical charging revenue, running costs, reserves and cash available for distribution."],
  hi: ["चार्जिंग साइट के कैश फ़्लो का उदाहरण","काल्पनिक चार्जिंग कमाई, संचालन खर्च, अलग रखी गई रकम और बाँटने के लिए उपलब्ध नकदी की तुलना करें।"],
});
import { formatINR, isLocale } from "@/lib/locales";

export default async function InvestmentCalculator({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = investmentContent[locale].cash;
  const result = portfolioExample(portfolioInputs);
  const values = [result.revenue, result.runningCosts, result.reserve, result.distributable];
  const percent = new Intl.NumberFormat(locale === "hi" ? "hi-IN" : "en-IN", { style: "percent" });
  const { locations, utilization, tariff, electricityCost, operatingCosts, reservePercent } = portfolioInputs;
  const assumptions = [locations, percent.format(utilization), `${formatINR(tariff, locale)}/kWh`, `${formatINR(electricityCost, locale)}/kWh`, formatINR(operatingCosts, locale), percent.format(reservePercent)];

  return (
    <section className="wrap page-body">
      <span className="eyebrow">{t.eyebrow}</span>
      <h1>{t.title}</h1><p>{t.intro}</p>
      <figure className="cash-flow">
        <figcaption><h2>{t.comparison}</h2></figcaption>
        <ComparisonBars label={t.comparison} rows={t.labels.map((label, index) => ({ label, value: values[index], text: formatINR(values[index], locale) }))} />
        <details className="education-details">
          <summary>{t.assumptions}</summary>
          <dl className="assessment-summary">{t.inputs.map((label, index) => <div key={label}><dt>{label}</dt><dd>{assumptions[index]}</dd></div>)}</dl>
        </details>
      </figure>
      <p className="risk-note">{t.risk}</p>
    </section>
  );
}
