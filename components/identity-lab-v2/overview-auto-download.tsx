"use client";

import { useEffect, useRef } from "react";
import { OVERVIEW_PDF } from "@/lib/identity-lab-overview";

// Starts the overview PDF download once, shortly after the page has loaded (so Vercel Analytics has recorded the
// page view first). Browsers that block automatic downloads still have the visible button on the page.
export function OverviewAutoDownload() {
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const timer = window.setTimeout(() => {
      const a = document.createElement("a");
      a.href = OVERVIEW_PDF.href;
      a.download = OVERVIEW_PDF.fileName;
      a.rel = "noopener";
      document.body.appendChild(a);
      a.click();
      a.remove();
    }, 700);
    return () => window.clearTimeout(timer);
  }, []);

  return null;
}
