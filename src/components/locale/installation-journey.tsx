import { infrastructureContent } from "@/lib/infrastructure-content";
import type { Locale } from "@/lib/locales";

export function InstallationJourney({ locale }: { locale: Locale }) {
  const { journeyTitle, stages } = infrastructureContent[locale];

  return (
    <section className="installation" id="installation" aria-labelledby="installation-title">
      <h2 id="installation-title">{journeyTitle}</h2>
      <ol className="installation-stages">
        {stages.map(([title, detail], index) => (
          <li key={title}>
            <span className="installation-step-number" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3>{title}</h3>
            <p>{detail}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
