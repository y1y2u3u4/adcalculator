import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-bg/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-5xl mx-auto px-5 h-14 flex items-center justify-between">
        <Link
          href="/"
          className="text-primary font-semibold text-lg tracking-tight hover:text-primary-dark transition-colors"
        >
          AdCalc<span className="text-text-dim font-normal">.tools</span>
        </Link>
        <nav className="flex items-center gap-4 md:gap-6 text-sm">
          <Link href="/cpm-calculator" className="nav-link">
            CPM
          </Link>
          <Link href="/roas-calculator" className="nav-link">
            ROAS
          </Link>
          <Link href="/break-even-roas-calculator" className="nav-link">
            Break-even
          </Link>
        </nav>
      </div>
    </header>
  );
}
