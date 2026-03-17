import type { Metadata } from "next";
import Link from "next/link";
import BreakevenRoasCalculator from "@/components/BreakevenRoasCalculator";

export const metadata: Metadata = {
  title: "Break-even ROAS Calculator — Find Your Minimum Ad Target (Free)",
  description:
    "Free break-even ROAS calculator: enter your product costs to find the minimum ROAS needed to be profitable. Accounts for COGS, shipping, and transaction fees.",
  alternates: {
    canonical: "https://adcalc.tools/break-even-roas-calculator",
  },
};

const faqs = [
  {
    q: "What is break-even ROAS?",
    a: "Break-even ROAS is the minimum return on ad spend you need so that your ad revenue exactly covers all costs — product costs, shipping, transaction fees, and the ad spend itself. Any ROAS above this number means you're profitable.",
  },
  {
    q: "How do you calculate break-even ROAS?",
    a: "Break-even ROAS = Selling Price ÷ (Selling Price − Total Costs). For example, if you sell a product for $50 with $20 in total costs, your break-even ROAS is $50 ÷ ($50 − $20) = 1.67x. Your ads must return at least $1.67 for every $1 spent.",
  },
  {
    q: "Why is break-even ROAS important?",
    a: "Many advertisers target a generic ROAS like 4x without knowing their actual break-even point. If your margins are thin, you might need 5x+ to profit. If margins are high, even 2x could be profitable. Knowing your break-even ROAS eliminates guesswork.",
  },
  {
    q: "What costs should I include?",
    a: "Include all variable costs per unit: Cost of Goods Sold (COGS), shipping and fulfillment, payment processing fees (e.g., Stripe 2.9% + $0.30), packaging, and any other per-order costs. Do not include fixed overhead like rent or salaries.",
  },
  {
    q: "What if my break-even ROAS is very high?",
    a: "A high break-even ROAS (e.g., 5x+) means thin margins. Options: 1) Increase your selling price, 2) Negotiate lower COGS, 3) Reduce shipping costs, 4) Increase average order value with bundles/upsells, 5) Focus on organic/free traffic channels.",
  },
  {
    q: "How does break-even ROAS relate to profit margin?",
    a: "They're inversely related. Break-even ROAS = 1 ÷ Profit Margin. A 50% margin means a break-even ROAS of 2x. A 20% margin means 5x. Higher margins give you more room for profitable advertising.",
  },
];

export default function BreakevenRoasPage() {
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
          <span className="text-text">Break-even ROAS Calculator</span>
        </nav>

        <h1 className="text-3xl md:text-4xl font-bold text-text-bright tracking-tight mb-3">
          Break-even ROAS Calculator
        </h1>
        <p className="text-text-dim text-lg mb-8 max-w-2xl leading-relaxed">
          Find the minimum ROAS your ads need to be profitable. Enter your
          product economics and get a precise break-even target.
        </p>

        <BreakevenRoasCalculator />

        {/* Formula */}
        <section className="mt-16">
          <div className="section-sep mb-12" />
          <h2 className="text-2xl font-bold text-text-bright mb-4">
            Break-even ROAS Formula
          </h2>
          <div className="bg-card border border-border rounded-xl p-6">
            <p className="text-xl font-mono font-semibold text-primary text-center mb-6">
              BE-ROAS = Selling Price &divide; (Selling Price &minus; Total
              Costs)
            </p>
            <p className="text-text-dim text-sm leading-relaxed mb-4">
              This formula tells you the minimum revenue per ad dollar needed to
              cover all your costs. The relationship to profit margin is:
            </p>
            <p className="font-mono text-sm bg-white border border-border-light rounded-lg px-4 py-3">
              BE-ROAS = 1 &divide; Profit Margin
            </p>
          </div>

          <div className="mt-6">
            <h3 className="text-lg font-semibold text-text mb-3">Example</h3>
            <div className="bg-card border border-border rounded-lg p-5 text-sm">
              <div className="grid grid-cols-2 gap-2 mb-4">
                <div className="text-text-dim">Selling Price:</div>
                <div className="font-medium text-text">$49.99</div>
                <div className="text-text-dim">Cost of Goods:</div>
                <div className="font-medium text-text">$15.00</div>
                <div className="text-text-dim">Shipping:</div>
                <div className="font-medium text-text">$5.00</div>
                <div className="text-text-dim">Transaction Fee (3%):</div>
                <div className="font-medium text-text">$1.50</div>
                <div className="text-text-dim font-semibold border-t border-border pt-2">
                  Total Costs:
                </div>
                <div className="font-semibold text-text border-t border-border pt-2">
                  $21.50
                </div>
              </div>
              <p className="font-mono bg-white border border-border-light rounded px-3 py-2">
                BE-ROAS = $49.99 &divide; ($49.99 &minus; $21.50) = $49.99
                &divide; $28.49 = <strong>1.75x</strong>
              </p>
              <p className="text-text-dim mt-3">
                Your ads need a ROAS of at least <strong>1.75x</strong> to break
                even. If your actual ROAS is 4x, your profit per $1 ad spend is
                $4.00 &minus; $1.75 = <strong>$2.25</strong>.
              </p>
            </div>
          </div>
        </section>

        {/* Why It Matters */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-text-bright mb-4">
            Why Break-even ROAS Matters
          </h2>
          <div className="space-y-4 text-sm text-text-dim leading-relaxed">
            <p>
              Most advertisers target arbitrary ROAS numbers like 3x or 4x
              without knowing if those numbers actually make them money. A
              business selling high-margin digital products might profit at 1.5x
              ROAS, while a dropshipper with thin margins might need 6x or more.
            </p>
            <p>
              By calculating your exact break-even ROAS, you can:
            </p>
            <ul className="list-disc ml-5 space-y-1">
              <li>Set accurate ROAS targets for each product</li>
              <li>
                Know immediately when a campaign is profitable vs. losing money
              </li>
              <li>
                Make confident scaling decisions — scale winners, cut losers
              </li>
              <li>
                Compare profitability across products with different margins
              </li>
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-16">
          <div className="section-sep mb-12" />
          <h2 className="text-2xl font-bold text-text-bright mb-6">
            Break-even ROAS FAQ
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
              href="/roas-calculator"
              className="bg-card border border-border rounded-lg px-5 py-4 hover:border-primary/30 transition-colors"
            >
              <p className="font-medium text-text">ROAS Calculator</p>
              <p className="text-text-dim text-sm">
                Calculate your Return on Ad Spend
              </p>
            </Link>
            <Link
              href="/cpm-calculator"
              className="bg-card border border-border rounded-lg px-5 py-4 hover:border-primary/30 transition-colors"
            >
              <p className="font-medium text-text">CPM Calculator</p>
              <p className="text-text-dim text-sm">
                Calculate Cost Per Mille
              </p>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
