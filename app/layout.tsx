import type { Metadata } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import "./globals.css";

export const dynamic = "force-static";

const assetBase = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const display = Manrope({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const body = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.glimbaro.com"),
  title: {
    default: "Glimbaro International | St. Kitts & Nevis",
    template: "%s | Glimbaro International",
  },
  description:
    "Pest control across St. Kitts & Nevis and simple, comfortable guest-house stays in Basseterre.",
  keywords: [
    "Glimbaro International",
    "St Kitts pest control",
    "Basseterre guest house",
    "St Kitts accommodation",
  ],
  openGraph: {
    title: "Glimbaro International",
    description: "Care, comfort & protection in St. Kitts & Nevis.",
    type: "website",
    locale: "en_KN",
  },
  icons: { icon: `${assetBase}/favicon.svg` },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable}`}>{children}</body>
    </html>
  );
}
