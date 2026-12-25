import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";

export function PageShell({ eyebrow, title, description, sectionTitle, children, note, action }: { eyebrow: string; title: string; description: string; sectionTitle: string; children: React.ReactNode; note: string; action?: { label: string; href: string } }) {
  return <>
    <section className="page-hero"><div className="wrap page-hero-grid"><div><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: eyebrow }]} /><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p>{action && <Link className="button" href={action.href}>{action.label}<span aria-hidden="true">↗</span></Link>}</div><div className="page-art" aria-hidden="true"><span className="art-orbit"/><span className="art-core">ϟ</span></div></div></section>
    <section className="wrap page-body"><div><span className="eyebrow">A useful starting point</span><h2>{sectionTitle}</h2>{children}</div><aside className="side-note"><span>Current status</span><p>{note}</p></aside></section>
  </>;
}
