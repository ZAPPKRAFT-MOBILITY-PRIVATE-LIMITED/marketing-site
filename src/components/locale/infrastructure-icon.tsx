const paths = {
  residential: "M3 22h26M6 22V10l7-5 7 5v12M20 14h6v8M11 22v-5h4v5M10 12h6",
  commercial: "M3 25h26M6 25V8h20v17M6 13h20M11 17h3m4 0h3m-10 4h3m4 0h3",
  fleet: "M3 9h16v13H3zM19 13h5l5 5v4H19M6 22a3 3 0 1 0 6 0m9 0a3 3 0 1 0 6 0",
  enterprise: "M4 28V11h8v17M12 28V4h9v24M21 28V15h7v13M7 15h2m-2 4h2m6-10h3m-3 5h3m-3 5h3m5 0h2m-2 4h2",
  partners: "M3 12h7v8H3zm19 0h7v8h-7zM10 14h4l3-3 5 3m-12 4 5 5 7-5",
  supply: "M16 3 9 28m7-25 7 25M11 20h10M8 12h16M6 16l2-4m18 4-2-4M11 20l10-8m0 8L11 12",
  charger: "M6 28h14M9 28V5h11v23M12 9h5v6h-5zm8 9h3a3 3 0 0 1 3 3v1m-2-2v4h4v-4",
  vehicle: "M3 21v-4l4-2 3-6h12l4 6 3 2v4H3zm4 0v3m18-3v3M8 15h17",
  brief: "M8 4h12l5 5v19H8zM20 4v6h5M12 15h9m-9 5h9m-9 4h5",
  assessment: "M5 5h13v13H5zM14 14l13 13m-5-5 3-3M8 9h7M8 13h4",
  proposal: "M7 5h18v23H7zM11 10h10m-10 5h5m-5 5h10m-10 4h7",
} as const;

export type InfrastructureSymbol = keyof typeof paths;

export function InfrastructureIcon({ symbol }: { symbol: InfrastructureSymbol }) {
  return <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d={paths[symbol]} /></svg>;
}
