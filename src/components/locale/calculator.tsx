"use client";

import { useState } from "react";
import type { Locale } from "@/lib/locales";
import { estimateChargingTime } from "@/lib/finance";
import { toolContent } from "@/lib/tool-content";
import { ComparisonBars } from "./comparison-bars";

const fields = [
  { id: "battery-capacity", min: 1, max: 500, initial: "60" },
  { id: "current-battery", min: 0, max: 100, initial: "20" },
  { id: "target-battery", min: 0, max: 100, initial: "80" },
  { id: "charger-power", min: 1, max: 500, initial: "30" },
  { id: "vehicle-limit", min: 1, max: 500, initial: "30" },
];

export function ChargingCalculator({ locale }: { locale: Locale }) {
  const t = toolContent[locale].charging;
  const [values, setValues] = useState(() => fields.map(field => field.initial));
  const [batteryKwh, currentPercent, targetPercent, chargerKw, vehicleLimitKw] = values.map(Number);
  const tag = locale === "hi" ? "hi-IN" : "en-IN";
  const number = new Intl.NumberFormat(tag, { maximumFractionDigits: 1 });
  const unit = (value: number, suffix: string) => `${number.format(value)}\u00a0${suffix}`;
  const errors = fields.map(({ min, max }, index) => {
    const value = Number(values[index]);
    if (values[index] === "" || !Number.isFinite(value) || value < min || value > max) {
      return t.range.replace("{min}", number.format(min)).replace("{max}", number.format(max));
    }
    return index === 2 && values[1] !== "" && currentPercent >= 0 && currentPercent <= 100 && targetPercent < currentPercent ? t.target : "";
  });
  const result = errors.some(Boolean) ? null : estimateChargingTime({ batteryKwh, currentPercent, targetPercent, chargerKw, vehicleLimitKw, efficiency: .9 });
  const minutes = Math.round(result?.minutes ?? 0);
  const time = new Intl.NumberFormat(tag, { style: "unit", unit: "hour", unitDisplay: "short" }).format(Math.floor(minutes / 60)) +
    " " + new Intl.NumberFormat(tag, { style: "unit", unit: "minute", unitDisplay: "short" }).format(minutes % 60);
  const metrics = result ? [unit(result.energyKwh, "kWh"), time, unit(result.effectiveKw, "kW")] : [];

  return (
    <div className="tool-panel">
      <div className="tool-grid">
        {fields.map(({ id, min, max }, index) => (
          <div className="tool-field" key={id}>
            <label htmlFor={id}>{t.fields[index]}</label>
            <input id={id} name={id} type="number" inputMode="decimal" min={min} max={max} step="any"
              value={values[index]} aria-invalid={Boolean(errors[index])}
              aria-describedby={errors[index] ? `${id}-error` : undefined}
              onChange={event => {
                const value = event.target.value;
                setValues(previous => previous.map((entry, position) => position === index ? value : entry));
              }} />
            {errors[index] && <p className="tool-error" id={`${id}-error`}>{errors[index]}</p>}
          </div>
        ))}
      </div>
      <div role="status" aria-atomic="true" className={result ? "result-grid" : "result-grid tool-error"}>
        {result ? metrics.map((metric, index) => (
          <div key={t.results[index]}><span>{t.results[index]}</span><strong key={metric} data-motion>{metric}</strong></div>
        )) : <p>{t.unavailable}</p>}
      </div>
      {result && <ComparisonBars label={t.comparison} rows={[chargerKw, vehicleLimitKw, result.effectiveKw].map((value, index) => (
        { label: t.power[index], value, text: unit(value, "kW") }
      ))} />}
      <p className="tool-note">{t.note}</p>
    </div>
  );
}
