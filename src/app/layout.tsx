import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://adcalc.tools"),
  title: {
    default:
      "Free Marketing Calculators — CPM, ROAS, CPC & More | AdCalc.tools",
    template: "%s | AdCalc.tools",
  },
  description:
    "Free online advertising calculators with 2026 platform benchmarks. Calculate CPM, ROAS, break-even ROAS, CPC, and more. Compare your results against Google, Meta, TikTok averages.",
  keywords: [
    "cpm calculator",
    "roas calculator",
    "break even roas calculator",
    "cpc calculator",
    "cpm formula",
    "advertising calculator",
    "marketing calculator",
    "cost per mille",
    "return on ad spend",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://adcalc.tools",
    siteName: "AdCalc.tools",
    title: "Free Marketing Calculators — CPM, ROAS, CPC & More",
    description:
      "Free advertising calculators with real-time platform benchmarks. Calculate CPM, ROAS, break-even ROAS instantly.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Marketing Calculators | AdCalc.tools",
    description:
      "Calculate CPM, ROAS, break-even ROAS with 2026 platform benchmarks.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://adcalc.tools",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} antialiased min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
