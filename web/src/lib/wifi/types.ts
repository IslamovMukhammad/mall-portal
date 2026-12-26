/**
 * What the network page needs from any Wi-Fi system. Today the only provider is the
 * simulator; a real controller (UniFi, Meraki, MikroTik…) would implement the same
 * interface and the page would not change. Which one the mall has: OPEN_QUESTIONS #15.
 */
export type AccessPoint = { id: string; level: number; x: number; y: number; place: string; capacity: number };
export type ApState = "ok" | "busy" | "down";
export type ApSnapshot = AccessPoint & { state: ApState; clients: number };
export type Incident = { apId: string; place: string; level: number; from: string; to: string; minutes: number; reason: string; ongoing: boolean };

export interface WifiProvider {
  readonly simulated: boolean;
  /** Every access point as it is at this moment. */
  snapshot(at: Date): Promise<ApSnapshot[]>;
  /** People online in the whole mall at the start of each hour of a Tashkent day; null for hours still to come. */
  hourly(day: string, now: Date): Promise<(number | null)[]>;
  /** Outages in the last `days` days, newest first. */
  incidents(now: Date, days: number): Promise<Incident[]>;
}
