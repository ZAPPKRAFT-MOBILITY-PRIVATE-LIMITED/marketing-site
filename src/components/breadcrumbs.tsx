import Link from "next/link";
import { siteOrigin } from "@/lib/site-origin";

type Crumb = { label: string; href?: string };
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const base = siteOrigin;
  const data = base && { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.label, ...(item.href ? { item: `${base}${item.href}` } : {}) })) };
  return <><nav aria-label="Breadcrumb"><ol className="breadcrumbs">{items.map((item, index) => <li key={item.label}>{item.href && index < items.length - 1 ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}</li>)}</ol></nav>{data && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />}</>;
}
