import Link from "next/link";
import { notFound } from "next/navigation";
import { investmentContent } from "@/lib/investment-content";
import { pageMetadata } from "@/lib/localized-metadata";
import { isLocale } from "@/lib/locales";

export const generateMetadata = pageMetadata("/investments", {
  en: ["EV charging projects: investment basics", "Learn how a charging site works, how costs affect cash and what to check before investing."],
  hi: ["EV चार्जिंग प्रोजेक्ट: निवेश की बुनियादी बातें", "जानें कि चार्जिंग साइट कैसे काम करती है, खर्च नकदी को कैसे बदलते हैं और निवेश से पहले क्या जाँचना चाहिए।"],
});

export default async function Investments({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = investmentContent[locale].overview;

  return (
    <article className="wrap page-body investment-page">
      <header className="investment-intro">
        <span className="eyebrow">{c.eyebrow}</span>
        <h1>{c.title}</h1>
        <p>{c.intro}</p>
      </header>

      <section className="investment-context" aria-labelledby="investment-context-title">
        <div>
          <span className="eyebrow">{c.contextEyebrow}</span>
          <h2 id="investment-context-title">{c.contextTitle}</h2>
          <p>{c.contextNote}</p>
        </div>
      </section>

      <section className="investment-money" aria-labelledby="investment-money-title">
        <span className="eyebrow">{c.learningEyebrow}</span>
        <h2 id="investment-money-title">{c.learningTitle}</h2>
        <p>{c.learningBody}</p>
      </section>

      <section className="investment-section" aria-labelledby="investment-strategy-title">
        <span className="eyebrow">{c.strategyEyebrow}</span>
        <h2 id="investment-strategy-title">{c.strategyTitle}</h2>
        <p className="investment-lead">{c.strategyIntro}</p>
        <ol className="investment-principles">
          {c.strategy.map(([title, body], index) => <li key={title}><span aria-hidden="true">0{index + 1}</span><div><h3>{title}</h3><p>{body}</p></div></li>)}
        </ol>
      </section>

      <section className="investment-section" aria-labelledby="investment-risks-title">
        <span className="eyebrow">{c.riskEyebrow}</span>
        <div className="investment-risks">
          {c.risks.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}
        </div>
      </section>

      <section className="investment-section" aria-labelledby="investment-diligence-title">
        <span className="eyebrow">{c.diligenceEyebrow}</span>
        <h2 id="investment-diligence-title">{c.diligenceTitle}</h2>
        <ul className="investment-checklist">{c.diligence.map(question => <li key={question}>{question}</li>)}</ul>
      </section>

      <section className="investment-next">
        <div><h2>{c.nextTitle}</h2><p className="risk-note">{c.note}</p></div>
        <Link className="button" href={`/${locale}/investments/calculator`}>{c.nextCta}<span aria-hidden="true">↗</span></Link>
      </section>

      <section className="investment-references" aria-labelledby="investment-references-title">
        <h2 id="investment-references-title">{c.referencesTitle}</h2>
        <ul>{c.references.map(([label, href]) => <li key={href}><a href={href} target="_blank" rel="noreferrer">{label} ↗</a></li>)}</ul>
      </section>
    </article>
  );
}
