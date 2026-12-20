import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-top">
        <div>
          <Link href="/" className="brand footer-brand">
            <span className="brand-mark">Q</span>
            <span>QuickTools<span className="brand-dot">.</span>dev</span>
          </Link>
          <p className="footer-tagline">Useful online tools. No subscriptions. No unnecessary accounts.</p>
        </div>
        <div className="footer-links">
          <Link href="/#tools">Tools</Link>
          <Link href="/about">About</Link>
          <Link href="/privacy-policy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
      <div className="site-container footer-bottom">
        <span>© {new Date().getFullYear()} QuickTools.dev</span>
        <span>Free tools, built to be useful.</span>
      </div>
    </footer>
  );
}
