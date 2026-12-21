import type { Metadata, Viewport } from "next";
import { Onest, Unbounded } from "next/font/google";
import "./globals.css";
import { siteUrl } from "@/lib/site-url";
import { THEME_BOOT_SCRIPT } from "@/lib/theme";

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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1525" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the boot script sets data-theme on <html> before React hydrates.
    <html lang="uz" className={`${onest.variable} ${unbounded.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
      </head>
      <body className="min-h-dvh flex flex-col">{children}</body>
    </html>
  );
}
