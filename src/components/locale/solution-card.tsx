import Link from "next/link";
import { InfrastructureIcon, type InfrastructureSymbol } from "./infrastructure-icon";

export function SolutionCard({ href, title, copy, audience, symbol }: {
  href: string;
  title: string;
  copy: string;
  audience?: string;
  symbol?: InfrastructureSymbol;
}) {
  return (
    <Link className="solution-card motion-card" href={href}>
      {audience && <span className="card-top">{audience}</span>}
      {symbol && <span className="card-illustration"><InfrastructureIcon symbol={symbol} /></span>}
      <div><h3>{title}</h3><p>{copy}</p></div>
      <span className="card-arrow" aria-hidden="true">↗</span>
    </Link>
  );
}
