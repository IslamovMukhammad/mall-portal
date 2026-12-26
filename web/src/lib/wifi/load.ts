import "server-only";
import { toDay } from "@/lib/admin/dates";
import { wifiProvider } from "@/lib/wifi/simulator";

/** Everything the network page shows, for this moment. */
export async function loadWifi() {
  const wifi = wifiProvider();
  const now = new Date();
  const today = toDay(now);
  const [points, hourly, incidents] = await Promise.all([wifi.snapshot(now), wifi.hourly(today, now), wifi.incidents(now, 14)]);
  return { now: now.toISOString(), today, points, hourly, incidents, simulated: wifi.simulated };
}
