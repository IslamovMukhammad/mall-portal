"use client";

import { useEffect, useRef } from "react";
import { sendEvent, type AppEvent } from "@/lib/events";

const TYPING_MS = 1200;

/**
 * Sends one analytics event when it mounts (and again if the event changes). Renders nothing.
 * The search box searches while people type, so a search counts only once they pause or
 * open a result; otherwise the reports would fill up with "kr", "kro", "kros".
 */
export function Track(event: AppEvent) {
  const key = JSON.stringify(event);
  const waiting = useRef<AppEvent | null>(null);

  useEffect(() => {
    const e = JSON.parse(key) as AppEvent;
    if (e.type !== "search" && e.type !== "search_zero") return sendEvent(e);
    waiting.current = e;
    const timer = setTimeout(() => {
      waiting.current = null;
      sendEvent(e);
    }, TYPING_MS);
    return () => clearTimeout(timer);
  }, [key]);

  // Leaving the page before the pause is over: the last search still counts.
  useEffect(
    () => () => {
      if (waiting.current) sendEvent(waiting.current);
      waiting.current = null;
    },
    [],
  );
  return null;
}
