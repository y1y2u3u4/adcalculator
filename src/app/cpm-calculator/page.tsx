import type { Metadata } from "next";
import Link from "next/link";
import CpmCalculator from "@/components/CpmCalculator";
import {
  PlatformBenchmarkTable,
  IndustryBenchmarkTable,
} from "@/components/BenchmarkTable";

export const metadata: Metadata = {
  title: "CPM Calculator — Calculate Cost Per Mille Instantly (Free)",
  description:
    "Free CPM calculator: enter any two values (ad spend, impressions, CPM) to calculate the third instantly. Compare your CPM against 2026 benchmarks for Google, Meta, TikTok, LinkedIn.",
  alternates: { canonical: "https://adcalc.tools/cpm-calculator" },
};

const faqs = [
  {
    q: "What is CPM?",
    a: "CPM stands for Cost Per Mille, where 'mille' is Latin for thousand. It represents the cost an advertiser pays for 1,000 ad impressions. CPM is the standard pricing model for display, video, and social media advertising.",
  },
  {
    q: "How do you calculate CPM?",
    a: "The CPM formula is: CPM = (Total Ad Spend ÷ Total Impressions) × 1,000. For example, if you spend $500 on a campaign that generates 100,000 impressions, your CPM is ($500 ÷ 100,000) × 1,000 = $5.00.",
  },
  {
    q: "What is a good CPM in 2026?",
    a: "A 'good' CPM varies by platform. Google Display averages $2-$5, Meta (Facebook) around $6.59, Instagram ~$9.46, TikTok $6-$8, and LinkedIn $30-$100. A CPM below your platform's average is generally good. Industry also matters — finance and insurance CPMs are naturally higher.",
  },
  {
    q: "CPM vs CPC: which is better?",
    a: "CPM is better for brand awareness campaigns where you want maximum reach. CPC is better for performance campaigns where you want clicks and conversions. Many advertisers use CPM for top-of-funnel and CPC for bottom-of-funnel campaigns.",
  },
  {
    q: "How can I lower my CPM?",
    a: "1) Improve ad relevance and quality scores, 2) Narrow targeting to reduce competition, 3) Test different ad formats (video often has lower CPM), 4) Run campaigns during off-peak hours, 5) Use A/B testing to find the best-performing creatives.",
  },
  {
    q: "What is eCPM?",
    a: "eCPM (effective CPM) calculates the actual cost per 1,000 impressions when you're using non-CPM pricing (like CPC or CPA). It normalizes different pricing models so you can compare them apples-to-apples. Formula: eCPM = (Total Cost ÷ Total Impressions) × 1,000.",
  },
];

export default function CpmCalculatorPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "CPM Calculator",
    url: "https://adcalc.tools/cpm-calculator",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />

      <div className="max-w-4xl mx-auto px-5 pt-12 pb-20">
        {/* Breadcrumb */}
        <nav className="text-sm text-text-dim mb-6">
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-text">CPM Calculator</span>
        </nav>

        {/* Header */}
        <h1 className="text-3xl md:text-4xl font-bold text-text-bright tracking-tight mb-3">
          CPM Calculator
        </h1>
        <p className="text-text-dim text-lg mb-8 max-w-2xl leading-relaxed">
          Calculate your Cost Per Mille (cost per 1,000 impressions) instantly.
          Enter any two values to find the third, then compare against platform
          benchmarks.
        </p>

        {/* Calculator */}
        <CpmCalculator />

        {/* Formula Section */}
        <section id="formula" className="mt-16">
          <div className="section-sep mb-12" />
          <h2 className="text-2xl font-bold text-text-bright mb-4">
            CPM Formula
          </h2>
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="text-center mb-6">
              <p className="text-xl font-mono font-semibold text-primary">
                CPM = (Total Cost &divide; Impressions) &times; 1,000
              </p>
            </div>
            <p className="text-text-dim text-sm leading-relaxed mb-4">
              The CPM formula divides your total advertising cost by the number
              of impressions, then multiplies by 1,000 to get the cost per
              thousand impressions. You can also rearrange this formula:
            </p>
            <ul className="text-sm text-text-dim space-y-2 ml-4">
              <li>
                <strong>Total Cost</strong> = (CPM &times; Impressions) &divide;
                1,000
              </li>
              <li>
                <strong>Impressions</strong> = (Total Cost &divide; CPM) &times;
                1,000
              </li>
            </ul>
          </div>

          <div className="mt-6">
            <h3 className="text-lg font-semibold text-text mb-3">
              CPM Calculation Example
            </h3>
            <p className="text-text-dim text-sm leading-relaxed">
              Suppose you spend <strong>$500</strong> on a Facebook campaign that
              generates <strong>100,000 impressions</strong>. Your CPM would be:
            </p>
            <p className="mt-2 font-mono text-sm bg-card border border-border rounded-lg px-4 py-3">
              CPM = ($500 &divide; 100,000) &times; 1,000 ={" "}
              <strong>$5.00</strong>
            </p>
            <p className="text-text-dim text-sm mt-2">
              This means you paid $5.00 for every 1,000 times your ad was shown.
              Compared to Meta&apos;s 2026 average CPM of $6.59, this is a
              below-average (good) CPM.
            </p>
          </div>
        </section>

        {/* When to Use CPM */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-text-bright mb-4">
            When to Use CPM Pricing
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-success-bg border border-[#a7f3d0] rounded-lg p-4">
              <h3 className="font-semibold text-[#065f46] mb-2">
                CPM Works Best For
              </h3>
              <ul className="text-sm text-[#065f46] space-y-1">
                <li>Brand awareness campaigns</li>
                <li>Reaching a wide audience</li>
                <li>Display and video advertising</li>
                <li>Social media reach campaigns</li>
                <li>Retargeting known audiences</li>
              </ul>
            </div>
            <div className="bg-warning-bg border border-[#fde68a] rounded-lg p-4">
              <h3 className="font-semibold text-[#92400e] mb-2">
                Consider CPC/CPA Instead For
              </h3>
              <ul className="text-sm text-[#92400e] space-y-1">
                <li>Direct response campaigns</li>
                <li>Lead generation</li>
                <li>E-commerce conversions</li>
                <li>App installs</li>
                <li>Performance-focused campaigns</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Platform Benchmarks */}
        <section id="benchmarks" className="mt-12">
          <h2 className="text-2xl font-bold text-text-bright mb-3">
            CPM Benchmarks by Platform (2026)
          </h2>
          <p className="text-text-dim text-sm mb-6">
            Compare your CPM against these platform averages to evaluate your ad
            performance. Data reflects 2026 advertising costs.
          </p>
          <div className="bg-card border border-border rounded-xl p-4 md:p-6">
            <PlatformBenchmarkTable />
          </div>
        </section>

        {/* Industry Benchmarks */}
        <section className="mt-8">
          <h2 className="text-2xl font-bold text-text-bright mb-3">
            CPM Benchmarks by Industry (2026)
          </h2>
          <div className="bg-card border border-border rounded-xl p-4 md:p-6">
            <IndustryBenchmarkTable />
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-16">
          <div className="section-sep mb-12" />
          <h2 className="text-2xl font-bold text-text-bright mb-6">
            CPM Calculator FAQ
          </h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group bg-card border border-border rounded-lg"
              >
                <summary className="px-5 py-4 cursor-pointer text-text font-medium hover:text-primary transition-colors list-none flex items-center justify-between">
                  {faq.q}
                  <span className="text-text-dim group-open:rotate-180 transition-transform ml-2">
                    &#9662;
                  </span>
                </summary>
                <div className="px-5 pb-4 text-text-dim text-sm leading-relaxed">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Related Calculators */}
        <section className="mt-12">
          <h2 className="text-lg font-semibold text-text mb-4">
            Related Calculators
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Link
              href="/roas-calculator"
              className="bg-card border border-border rounded-lg px-5 py-4 hover:border-primary/30 transition-colors"
            >
              <p className="font-medium text-text">ROAS Calculator</p>
              <p className="text-text-dim text-sm">
                Calculate your Return on Ad Spend
              </p>
            </Link>
            <Link
              href="/break-even-roas-calculator"
              className="bg-card border border-border rounded-lg px-5 py-4 hover:border-primary/30 transition-colors"
            >
              <p className="font-medium text-text">
                Break-even ROAS Calculator
              </p>
              <p className="text-text-dim text-sm">
                Find your minimum ROAS target
              </p>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
