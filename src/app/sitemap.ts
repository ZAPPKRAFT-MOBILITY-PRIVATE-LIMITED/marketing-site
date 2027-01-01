import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/site-origin";
const localized = ["/", "/ev-chargers", "/tools", "/tools/calculator", "/tools/site-assessment", "/investments", "/investments/calculator", "/partners", "/solutions/residential", "/solutions/commercial", "/solutions/fleet", "/solutions/enterprise"].flatMap(path => ["en", "hi"].map(locale => path === "/" ? `/${locale}` : `/${locale}${path}`));
export default function sitemap(): MetadataRoute.Sitemap { return siteOrigin ? localized.map(path => ({ url: `${siteOrigin}${path}`, changeFrequency: "monthly", priority: path === "/en" || path === "/hi" ? 1 : 0.6 })) : []; }
