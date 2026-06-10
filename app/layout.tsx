import type { Metadata } from "next";
import { Manrope, Space_Mono } from "next/font/google";
import { SiteEffects } from "@/components/site-effects";
import "./globals.css";

const manrope = Manrope({ variable: "--font-sans", subsets: ["latin"] });
const spaceMono = Space_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "700"] });

export const metadata: Metadata = {
  title: "Nova Digital — Digital experiences built for what's next",
  description: "Independent digital studio creating high-performance brands, websites, and digital products.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${manrope.variable} ${spaceMono.variable}`}><body>{children}<SiteEffects /></body></html>;
}
