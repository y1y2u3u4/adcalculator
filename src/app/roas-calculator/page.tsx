import type { Metadata } from "next";
import Link from "next/link";
import RoasCalculator from "@/components/RoasCalculator";

export const metadata: Metadata = {
  title: "ROAS Calculator — Calculate Return on Ad Spend (Free)",
  description:
    "Free ROAS calculator: enter revenue and ad spend to calculate your return on ad spend instantly. Learn what a good ROAS is and how to improve your advertising ROI.",
  alternates: { canonical: "https://adcalc.tools/roas-calculator" },
};

const faqs = [
  {
    q: "What is ROAS?",
    a: "ROAS (Return on Ad Spend) measures how much revenue you earn for every dollar spent on advertising. A ROAS of 5x means you earn $5 in revenue for every $1 spent on ads.",
  },
  {
    q: "How do you calculate ROAS?",
    a: "The ROAS formula is: ROAS = Revenue from Ads ÷ Ad Spend. For example, if your ads generated $10,000 in revenue and you spent $2,000 on ads, your ROAS is $10,000 ÷ $2,000 = 5x (or 500%).",
  },
  {
    q: "What is a good ROAS?",
    a: "A common benchmark is 4:1 (400%), meaning $4 earned for every $1 spent. However, what's 'good' depends on your margins. A business with 80% margins can profit at 2x ROAS, while a business with 20% margins needs at least 5x. Use our break-even ROAS calculator for a precise target.",
  },
  {
    q: "What is the difference between ROAS and ROI?",
    a: "ROAS measures revenue per ad dollar spent. ROI (Return on Investment) measures profit after all costs. ROAS of 5x doesn't mean 5x profit — you still need to subtract product costs, shipping, overhead, etc. ROI gives you the true profitability picture.",
  },
  {
    q: "How can I improve my ROAS?",
    a: "1) Optimize ad targeting to reach high-intent audiences, 2) Improve landing page conversion rates, 3) Increase average order value with upsells, 4) Retarget warm audiences for higher conversion, 5) Cut underperforming campaigns and reallocate budget to winners.",
  },
  {
    q: "Is ROAS the same as break-even ROAS?",
    a: "No. ROAS is your actual return on ad spend. Break-even ROAS is the minimum ROAS you need to cover all costs and not lose money. Your actual ROAS should always be above your break-even ROAS for profitable advertising.",
  },
];

export default function RoasCalculatorPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto px-5 pt-12 pb-20">
        <nav className="text-sm text-text-dim mb-6">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-text">ROAS Calculator</span>
        </nav>

        <h1 className="text-3xl md:text-4xl font-bold text-text-bright tracking-tight mb-3">
          ROAS Calculator
        </h1>
        <p className="text-text-dim text-lg mb-8 max-w-2xl leading-relaxed">
          Calculate your Return on Ad Spend instantly. Enter any two values to
          find the third and see how your ROAS stacks up.
        </p>

        <RoasCalculator />

        {/* Formula */}
        <section className="mt-16">
          <div className="section-sep mb-12" />
          <h2 className="text-2xl font-bold text-text-bright mb-4">
            ROAS Formula
          </h2>
          <div className="bg-card border border-border rounded-xl p-6">
            <p className="text-xl font-mono font-semibold text-primary text-center mb-6">
              ROAS = Revenue &divide; Ad Spend
            </p>
            <p className="text-text-dim text-sm leading-relaxed mb-4">
              The formula can also be expressed as a percentage: ROAS% = (Revenue
              &divide; Ad Spend) &times; 100. You can rearrange it to find:
            </p>
            <ul className="text-sm text-text-dim space-y-2 ml-4">
              <li>
                <strong>Revenue</strong> = ROAS &times; Ad Spend
              </li>
              <li>
                <strong>Ad Spend</strong> = Revenue &divide; ROAS
              </li>
            </ul>
          </div>

          <div className="mt-6">
            <h3 className="text-lg font-semibold text-text mb-3">
              ROAS Calculation Example
            </h3>
            <p className="text-text-dim text-sm leading-relaxed">
              Your Google Ads campaign generated{" "}
              <strong>$12,000 in revenue</strong> from{" "}
              <strong>$3,000 in ad spend</strong>:
            </p>
            <p className="mt-2 font-mono text-sm bg-card border border-border rounded-lg px-4 py-3">
              ROAS = $12,000 &divide; $3,000 = <strong>4.0x</strong> (400%)
            </p>
            <p className="text-text-dim text-sm mt-2">
              This means every $1 you spent on ads returned $4 in revenue. At
              4x, this is generally considered a good ROAS, but whether
              it&apos;s profitable depends on your product margins.
            </p>
          </div>
        </section>

        {/* ROAS Benchmarks */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-text-bright mb-4">
            ROAS Benchmarks
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-card border border-border rounded-lg p-5">
              <h3 className="font-semibold text-text mb-3">By Performance</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-dim">Losing Money</span>
                  <span className="badge-poor px-2 py-0.5 rounded-full text-xs font-medium">&lt; 1x</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-dim">Break-even</span>
                  <span className="badge-average px-2 py-0.5 rounded-full text-xs font-medium">1x – 3x</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-dim">Good</span>
                  <span className="badge-good px-2 py-0.5 rounded-full text-xs font-medium">4x – 7x</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-dim">Excellent</span>
                  <span className="badge-good px-2 py-0.5 rounded-full text-xs font-medium">8x+</span>
                </div>
              </div>
            </div>
            <div className="bg-card border border-border rounded-lg p-5">
              <h3 className="font-semibold text-text mb-3">By Industry (Avg)</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-dim">E-commerce</span>
                  <span className="font-medium text-text">4:1</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-dim">SaaS / Tech</span>
                  <span className="font-medium text-text">5:1</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-dim">Finance</span>
                  <span className="font-medium text-text">6:1</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-dim">Travel</span>
                  <span className="font-medium text-text">5:1</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-16">
          <div className="section-sep mb-12" />
          <h2 className="text-2xl font-bold text-text-bright mb-6">
            ROAS Calculator FAQ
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

        {/* Related */}
        <section className="mt-12">
          <h2 className="text-lg font-semibold text-text mb-4">
            Related Calculators
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Link
              href="/cpm-calculator"
              className="bg-card border border-border rounded-lg px-5 py-4 hover:border-primary/30 transition-colors"
            >
              <p className="font-medium text-text">CPM Calculator</p>
              <p className="text-text-dim text-sm">Calculate Cost Per Mille</p>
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
