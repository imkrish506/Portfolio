import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.scss";
import { portfolio } from "@/data/portfolio";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument", display: "swap" });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined);
const title = `${portfolio.name} | ${portfolio.role} | The story so far`;
const description = "Kriish Mehta, Business Analyst in Ahmedabad. A story about people, problems, products and the unexpected paths between them.";
export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title, description, applicationName: "Kriish Mehta Portfolio",
  alternates: siteUrl ? { canonical: siteUrl } : undefined,
  icons: { icon: "/icon.svg" },
  openGraph: { title, description, type: "website", images: [{ url: "/images/social-card.webp", width: 1200, height: 630, alt: "Kriish Mehta | People. Problems. Products." }] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/social-card.webp"] },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: "#101010", colorScheme: "dark" };
export default function RootLayout({ children }: { children: ReactNode }) { return <html lang="en" className={`${geist.variable} ${mono.variable} ${serif.variable}`}><body>{children}</body></html>; }
