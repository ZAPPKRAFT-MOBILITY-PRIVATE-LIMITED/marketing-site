const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const netlifyOrigin = process.env.URL?.trim();

export const siteOrigin = (configuredOrigin || netlifyOrigin)?.replace(/\/+$/, "");
