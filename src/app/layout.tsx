import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const exo = localFont({ src: "../../public/fonts/exo-latin-variable.woff2", weight: "400 900", display: "swap", variable: "--font-exo" });

const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL;
if (process.env.NODE_ENV === "production" && !configuredOrigin) throw new Error("NEXT_PUBLIC_SITE_URL must be set to the approved canonical origin before production build.");
const origin = configuredOrigin ?? "http://localhost:3000";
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
