import Link from "next/link";
import type { Metadata } from "next";
import { PlatformBenchmarkTable } from "@/components/BenchmarkTable";

export const metadata: Metadata = {
  title: "Free Marketing Calculators — CPM, ROAS, CPC & More | AdCalc.tools",
  description:
    "Free online advertising calculators with 2026 platform benchmarks. Calculate CPM, ROAS, break-even ROAS, CPC, and more. Compare against Google, Meta, TikTok averages.",
  alternates: { canonical: "https://adcalc.tools" },
};

const calculators = [
  {
    title: "CPM Calculator",
    description:
      "Calculate your Cost Per Mille (cost per 1,000 impressions). Compare your CPM against platform benchmarks.",
    href: "/cpm-calculator",
    volume: "122K",
    badge: "Most Popular",
  },
  {
    title: "ROAS Calculator",
    description:
      "Calculate Return on Ad Spend. Find out how much revenue you earn for every dollar spent on advertising.",
    href: "/roas-calculator",
    volume: "24K",
    badge: "High CPC",
  },
  {
    title: "Break-even ROAS Calculator",
    description:
      "Find your minimum ROAS target based on product economics. Know exactly when your ads become profitable.",
    href: "/break-even-roas-calculator",
    volume: "37K",
    badge: "Low Competition",
  },
];

const faqs = [
  {
    q: "What is CPM in advertising?",
    a: "CPM stands for Cost Per Mille (cost per thousand impressions). It measures how much you pay for every 1,000 times your ad is shown. The formula is: CPM = (Total Ad Spend / Total Impressions) x 1,000.",
  },
  {
    q: "What is a good CPM rate?",
    a: "A good CPM depends on your platform and industry. Google Display ads average $2-$5, Meta (Facebook) averages $6.59, Instagram around $9.46, and LinkedIn can be $30-$100. Generally, a CPM below your industry average is considered good.",
  },
  {
    q: "What is ROAS and how do you calculate it?",
    a: "ROAS (Return on Ad Spend) measures the revenue earned for every dollar spent on advertising. The formula is: ROAS = Revenue / Ad Spend. A ROAS of 4x means you earn $4 for every $1 spent.",
  },
  {
    q: "What is a good ROAS?",
    a: "A ROAS of 4:1 (400%) is generally considered good. A ROAS above 8:1 is excellent. However, you need to account for all costs beyond ad spend — use our break-even ROAS calculator for a precise target.",
  },
  {
    q: "What is break-even ROAS?",
    a: "Break-even ROAS is the minimum return on ad spend you need to cover all your costs. It accounts for product costs, shipping, transaction fees, and other expenses. Any ROAS above this threshold means you're profitable.",
  },
  {
    q: "How do I lower my CPM?",
    a: "To lower your CPM: 1) Narrow your audience targeting to reduce competition, 2) Improve ad quality and relevance scores, 3) Test different ad formats and placements, 4) Experiment across platforms, and 5) Optimize for off-peak hours.",
  },
  {
    q: "What is the difference between CPM, CPC, and CPA?",
    a: "CPM (Cost Per Mille) charges per 1,000 impressions — best for awareness. CPC (Cost Per Click) charges per click — best for traffic. CPA (Cost Per Acquisition) charges per conversion — best for direct response. Each model suits different campaign goals.",
  },
  {
    q: "Are these calculators free?",
    a: "Yes, all calculators on AdCalc.tools are 100% free with no signup required. Calculations are performed instantly in your browser — we don't store your data.",
  },
];

export default function HomePage() {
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

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-5 pt-20 pb-16 text-center">
        <p className="text-primary text-sm font-medium tracking-wide uppercase mb-3">
          Free Online Tools
        </p>
        <h1 className="text-4xl md:text-5xl font-bold text-text-bright tracking-tight mb-4">
          Marketing Calculators
        </h1>
        <p className="text-text-dim text-lg max-w-2xl mx-auto leading-relaxed">
          Calculate CPM, ROAS, and break-even ROAS instantly. Compare your ad
          performance against 2026 platform benchmarks for Google, Meta, TikTok,
          and more.
        </p>
      </section>

      {/* Calculator Cards */}
      <section className="max-w-5xl mx-auto px-5 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {calculators.map((calc) => (
            <Link
              key={calc.href}
              href={calc.href}
              className="group bg-card border border-border rounded-xl p-6 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold text-text group-hover:text-primary transition-colors">
                  {calc.title}
                </h2>
                {calc.badge && (
                  <span className="text-xs px-2 py-0.5 bg-primary-50 text-primary rounded-full font-medium">
                    {calc.badge}
                  </span>
                )}
              </div>
              <p className="text-text-dim text-sm leading-relaxed">
                {calc.description}
              </p>
              <p className="text-primary text-sm font-medium mt-4 group-hover:underline">
                Use Calculator &rarr;
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Section */}
      <section className="max-w-5xl mx-auto px-5 pb-16">
        <div className="section-sep mb-12" />
        <h2 className="text-2xl font-bold text-text-bright text-center mb-8">
          Why Use Our Calculators?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Instant Results",
              desc: "Enter two values, get the third instantly. No signup, no waiting.",
            },
            {
              title: "Platform Benchmarks",
              desc: "Compare your metrics against 2026 averages for Google, Meta, TikTok, and more.",
            },
            {
              title: "Complete Funnel",
              desc: "CPM, ROAS, and break-even ROAS — calculate the full advertising funnel in one place.",
            },
            {
              title: "100% Free & Private",
              desc: "All calculations run in your browser. We never see or store your data.",
            },
          ].map((item) => (
            <div key={item.title} className="text-center">
              <h3 className="font-semibold text-text mb-2">{item.title}</h3>
              <p className="text-text-dim text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Benchmarks Preview */}
      <section id="benchmarks" className="max-w-5xl mx-auto px-5 pb-16">
        <div className="section-sep mb-12" />
        <h2 className="text-2xl font-bold text-text-bright text-center mb-3">
          CPM Benchmarks by Platform (2026)
        </h2>
        <p className="text-text-dim text-center mb-8 max-w-xl mx-auto">
          Use these benchmarks to evaluate your advertising costs. Data is based
          on 2026 industry averages across major advertising platforms.
        </p>
        <div className="bg-card border border-border rounded-xl p-4 md:p-6">
          <PlatformBenchmarkTable />
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-5 pb-20">
        <div className="section-sep mb-12" />
        <h2 className="text-2xl font-bold text-text-bright text-center mb-8">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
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

      {/* Coming Soon */}
      <section className="max-w-5xl mx-auto px-5 pb-20 text-center">
        <div className="section-sep mb-12" />
        <h2 className="text-xl font-bold text-text-bright mb-4">
          More Calculators Coming Soon
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          {[
            "CPC Calculator",
            "CTR Calculator",
            "CPA Calculator",
            "eCPM Calculator",
            "CPM Formula Guide",
            "Facebook Ads Calculator",
            "TikTok Ads Calculator",
            "Google Ads Calculator",
          ].map((name) => (
            <span
              key={name}
              className="px-3 py-1.5 bg-card border border-border rounded-full text-sm text-text-dim"
            >
              {name}
            </span>
          ))}
        </div>
      </section>
    </>
  );
}
