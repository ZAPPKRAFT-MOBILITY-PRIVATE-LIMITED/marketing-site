"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function RevealGrid({ children }: { children: ReactNode }) {
  const grid = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!grid.current || !("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute("data-revealed", "");
        observer.unobserve(target);
      }
    }, { threshold: 0.14 });

    for (const card of grid.current.children) observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return <div className="bento reveal-grid" ref={grid}>{children}</div>;
}
