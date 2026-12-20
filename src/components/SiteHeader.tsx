import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <Link href="/" className="brand" aria-label="QuickTools.dev home">
          <span className="brand-mark">Q</span>
          <span>QuickTools<span className="brand-dot">.</span>dev</span>
        </Link>
        <nav className="header-nav" aria-label="Main navigation">
          <Link href="/#tools">All tools</Link>
          <Link href="/about">About</Link>
          <Link href="/privacy-policy">Privacy</Link>
        </nav>
        <Link className="header-cta" href="/#tools">Explore tools <span aria-hidden="true">↗</span></Link>
      </div>
    </header>
  );
}
