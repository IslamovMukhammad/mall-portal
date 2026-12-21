"use client";

import { useEffect } from "react";
import { sendEvent, type AppEvent } from "@/lib/events";

/** Sends one analytics event when it mounts (and again if the event changes). Renders nothing. */
export function Track(event: AppEvent) {
  const key = JSON.stringify(event);
  useEffect(() => {
    sendEvent(JSON.parse(key) as AppEvent);
  }, [key]);
  return null;
}
