import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: { default: "TechNest Daily — Smarter Digital Life", template: "%s | TechNest Daily" },
  description: "Practical technology tips, AI guides, Android help, Windows fixes, and digital productivity tutorials.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://technestdaily.vercel.app"),
  openGraph: { title: "TechNest Daily", description: "Clear, practical guides for a smarter digital life.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteHeader />{children}<SiteFooter /></body></html>;
}
