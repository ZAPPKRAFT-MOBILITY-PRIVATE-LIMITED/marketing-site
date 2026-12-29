import type { NextConfig } from "next";

// An approved NEXT_PUBLIC_SITE_URL always wins. Without one, Netlify builds use the project's own
// production address; builds anywhere else still stop at the check in src/app/layout.tsx.
const netlifyOrigin = process.env.NETLIFY ? process.env.URL?.replace(/^http:/, "https:") : undefined;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || netlifyOrigin;

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  ...(siteUrl && { env: { NEXT_PUBLIC_SITE_URL: siteUrl } }),
};

export default nextConfig;
