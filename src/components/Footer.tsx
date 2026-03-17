import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-card">
      <div className="max-w-5xl mx-auto px-5 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          <div>
            <h3 className="text-primary font-semibold mb-2">AdCalc.tools</h3>
            <p className="text-text-dim leading-relaxed">
              Free advertising calculators for digital marketers. Calculate CPM,
              ROAS, CPC, and more with real-time benchmark comparisons.
            </p>
          </div>
          <div>
            <h4 className="text-text-dim text-xs tracking-widest uppercase mb-3 font-medium">
              Calculators
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/cpm-calculator" className="nav-link text-sm">
                  CPM Calculator
                </Link>
              </li>
              <li>
                <Link href="/roas-calculator" className="nav-link text-sm">
                  ROAS Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/break-even-roas-calculator"
                  className="nav-link text-sm"
                >
                  Break-even ROAS Calculator
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-text-dim text-xs tracking-widest uppercase mb-3 font-medium">
              Resources
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/cpm-calculator#benchmarks" className="nav-link text-sm">
                  CPM Benchmarks 2026
                </Link>
              </li>
              <li>
                <Link href="/cpm-calculator#formula" className="nav-link text-sm">
                  CPM Formula
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="section-sep my-6" />
        <p className="text-center text-text-dim text-xs">
          &copy; {new Date().getFullYear()} AdCalc.tools &mdash; Free marketing
          calculators for advertisers and media buyers.
        </p>
      </div>
    </footer>
  );
}
