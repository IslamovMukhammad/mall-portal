"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** Asks the server for fresh numbers once a minute while the page is open and visible. */
export function AutoRefresh() {
  const router = useRouter();
  useEffect(() => {
    const t = setInterval(() => {
      if (document.visibilityState === "visible") router.refresh();
    }, 60_000);
    return () => clearInterval(t);
  }, [router]);
  return null;
}
