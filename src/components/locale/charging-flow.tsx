import { infrastructureContent } from "@/lib/infrastructure-content";
import type { Locale } from "@/lib/locales";
import { InfrastructureIcon } from "./infrastructure-icon";

const symbols = ["supply", "charger", "vehicle"] as const;

export function ChargingFlow({ locale }: { locale: Locale }) {
  const { flowTitle, flow, flowNote } = infrastructureContent[locale];
  return (
    <figure className="charging-flow">
      <figcaption><h2>{flowTitle}</h2><p>{flowNote}</p></figcaption>
      <ol className="charging-flow-steps">
        {flow.map((label, index) => (
          <li key={label}>
            <span className="diagram-node"><InfrastructureIcon symbol={symbols[index]} /></span>
            <span>{label}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
