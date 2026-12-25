import type { CSSProperties } from "react";

export function ComparisonBars({ label, rows }: {
  label: string;
  rows: { label: string; value: number; text: string }[];
}) {
  const max = Math.max(1, ...rows.map(row => row.value));

  return (
    <dl className="comparison-bars" aria-label={label}>
      {rows.map(row => (
        <div key={row.label}>
          <dt>{row.label}</dt>
          <dd><span className="comparison-track" aria-hidden="true"><i style={{ "--bar-share": row.value / max } as CSSProperties} /></span><strong>{row.text}</strong></dd>
        </div>
      ))}
    </dl>
  );
}
