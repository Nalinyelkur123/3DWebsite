import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { StoreProvider } from "@/context/StoreContext";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LUMORA — Vitamin C Brightening Serum",
  description:
    "Discover LUMORA Vitamin C Brightening Serum, a premium daily skincare formula designed for brighter, smoother-looking skin.",
  keywords: [
    "LUMORA",
    "Vitamin C Brightening Serum",
    "skincare",
    "30ml serum",
    "hyaluronic acid",
    "ferulic acid",
  ],
  openGraph: {
    title: "LUMORA — Vitamin C Brightening Serum",
    description:
      "A concentrated Vitamin C serum designed to visibly brighten, smooth and revive tired-looking skin.",
    type: "website",
    locale: "en_US",
    siteName: "LUMORA",
  },
  twitter: {
    card: "summary_large_image",
    title: "LUMORA — Vitamin C Brightening Serum",
    description:
      "A concentrated Vitamin C serum designed to visibly brighten, smooth and revive tired-looking skin.",
  },
};

export const viewport: Viewport = {
  themeColor: "#F8F5EF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} antialiased`}
    >
      <body className="bg-[var(--bg-ivory)] text-[var(--ink-charcoal)] font-sans selection:bg-[var(--accent-gold)]/20 selection:text-[var(--ink-charcoal)]">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
