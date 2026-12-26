"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function KeepPage() {
  const path = usePathname();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      const saved = sessionStorage.getItem("last-page");
      if (nav?.type === "reload" && saved && saved !== path) {
        window.location.replace(saved);
        return;
      }
    }
    sessionStorage.setItem("last-page", path);
  }, [path]);
  return null;
}
