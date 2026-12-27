"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/locales";
import { toolContent } from "@/lib/tool-content";

export function SiteAssessment({ locale }: { locale: Locale }) {
  const t = toolContent[locale].assessment;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>(() => t.steps.map(() => ""));
  const [error, setError] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const select = useRef<HTMLSelectElement>(null);
  const pendingFocus = useRef<"heading" | "select" | null>(null);
  const summary = step === t.steps.length;
  const choices = { unsure: t.unsure, known: t.known };
  const contactQuery = new URLSearchParams();
  answers.forEach(answer => contactQuery.append("assessment", answer));

  useEffect(() => {
    const destination = pendingFocus.current === "select" ? select.current : heading.current;
    if (pendingFocus.current) destination?.focus();
    pendingFocus.current = null;
  }, [step]);

  function goTo(index: number) {
    if (index !== step) pendingFocus.current = "heading";
    setError("");
    setStep(index);
  }

  function advance() {
    if (!answers[step]) {
      setError(t.required);
      select.current?.focus();
      return;
    }
    if (step === t.steps.length - 1) {
      const missing = answers.indexOf("");
      if (missing >= 0) {
        pendingFocus.current = "select";
        setError(t.summaryRequired);
        setStep(missing);
        return;
      }
    }
    goTo(step + 1);
  }

  return (
    <div className="tool-panel">
      <ol className="assessment-steps" aria-label={t.progress}>
        {t.steps.map((label, index) => (
          <li key={label}><button type="button" aria-current={index === step ? "step" : undefined} onClick={() => goTo(index)}><span aria-hidden="true">{index + 1}</span>{label}</button></li>
        ))}
      </ol>
      <div className="assessment-question">
        {!summary && <p className="eyebrow">{t.step.replace("{step}", String(step + 1)).replace("{total}", String(t.steps.length))}</p>}
        <h2 ref={heading} tabIndex={-1} id="assessment-question"><span key={step} data-motion>{summary ? t.summary : t.questions[step]}</span></h2>
        {summary ? (
          <>
            <p>{t.summaryNote}</p>
            <dl className="assessment-summary">{t.steps.map((label, index) => (
              <div key={label}><dt>{label}</dt><dd>{choices[answers[index] as keyof typeof choices]}</dd></div>
            ))}</dl>
          </>
        ) : (
          <>
            <select ref={select} id="assessment-choice" name="assessment-choice" aria-labelledby="assessment-question"
              aria-invalid={Boolean(error)} aria-describedby={error ? "assessment-error" : undefined}
              value={answers[step]} onChange={event => {
                const answer = event.target.value;
                setAnswers(previous => previous.map((entry, index) => index === step ? answer : entry));
                setError("");
              }}>
              <option value="">{t.choose}</option>
              <option value="unsure">{t.unsure}</option>
              <option value="known">{t.known}</option>
            </select>
            <p id="assessment-error" className="tool-error" role="status">{error}</p>
          </>
        )}
      </div>
      <div className="assessment-actions">
        <button type="button" className="button secondary" disabled={step === 0} onClick={() => goTo(step - 1)}>{t.back}</button>
        {summary ? <Link className="button" href={`/${locale}/contact?${contactQuery.toString()}`}>{t.contactCta}<span aria-hidden="true">↗</span></Link> : <button type="button" className="button" onClick={advance}>{step === t.steps.length - 1 ? t.review : t.next}</button>}
      </div>
      <p className="tool-note">{t.note}</p>
    </div>
  );
}
