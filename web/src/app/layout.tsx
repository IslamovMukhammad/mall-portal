import type { Metadata, Viewport } from "next";
import { Onest, Unbounded } from "next/font/google";
import "./globals.css";
import { siteUrl } from "@/lib/site-url";

const onest = Onest({ variable: "--font-onest", subsets: ["latin", "latin-ext", "cyrillic"] });
const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["500", "700"],
});

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: { default: "Infinity Mall — do'konlar, xarita, aksiyalar", template: "%s · Infinity Mall" },
  description:
    "Infinity Mall (demo): kerakli do'konni toping, qaysi qavatda ekanini ko'ring va aksiyalardan xabardor bo'ling.",
  openGraph: { siteName: "Infinity Mall", locale: "uz_UZ", type: "website" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#ffffff" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uz" className={`${onest.variable} ${unbounded.variable} antialiased`}>
      <body className="min-h-dvh flex flex-col">{children}</body>
    </html>
  );
}
