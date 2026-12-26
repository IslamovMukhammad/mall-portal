import type { Metadata } from "next";
import { CaptivePortal } from "./CaptivePortal";

export const metadata: Metadata = { title: "Mehmon Wi-Fi (demo)", robots: { index: false, follow: false } };

/** What a guest's phone would show after joining the mall's Wi-Fi. A demo: nothing is sent or stored. */
export default function WifiLoginPage() {
  return (
    <main className="band-solid grid min-h-dvh place-items-center px-4 py-10">
      <CaptivePortal />
    </main>
  );
}
