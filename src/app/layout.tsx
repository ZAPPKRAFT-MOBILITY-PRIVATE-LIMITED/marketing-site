import type { Metadata } from "next";
import localFont from "next/font/local";
import { siteOrigin } from "@/lib/site-origin";
import "./globals.css";

const exo = localFont({ src: "../../public/fonts/exo-latin-variable.woff2", weight: "400 900", display: "swap", variable: "--font-exo" });

if (process.env.NODE_ENV === "production" && !siteOrigin) throw new Error("Set NEXT_PUBLIC_SITE_URL or deploy on Netlify so its URL can provide the canonical origin.");
const origin = siteOrigin ?? "http://localhost:3000";
export const metadata: Metadata = {
  metadataBase: origin ? new URL(origin) : undefined,
  title: { default: "Chargerrr | EV charging infrastructure", template: "%s | Chargerrr" },
  description: "Charge Anywhere. Drive Everywhere. Explore Chargerrr EV charging infrastructure for residential, commercial, fleet, and enterprise sites.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "Chargerrr", title: "Chargerrr | Charge Anywhere. Drive Everywhere.", description: "EV charging infrastructure planning for residential, commercial, fleet, and enterprise sites." },
  twitter: { card: "summary_large_image", title: "Chargerrr | Charge Anywhere. Drive Everywhere.", description: "EV charging infrastructure planning for sites across India." },
  icons: { icon: "/chargerrr-mark.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-IN" suppressHydrationWarning className={exo.variable} data-scroll-behavior="smooth"><body>{children}</body></html>;
}
