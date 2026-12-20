import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About QuickTools.dev",
  description: "Learn about QuickTools.dev, a free collection of practical online utilities.",
};

export default function AboutPage() {
  return (
    <main className="site-container content-page">
      <p className="eyebrow">ABOUT US</p>
      <h1>Useful tools should be simple and accessible.</h1>
      <p>QuickTools.dev is being built as a collection of practical online utilities for developers, freelancers, students, and anyone who needs to get a small task done quickly.</p>
      <p>Our goal is to keep the core tools free to use, without mandatory accounts or subscriptions. We aim to process data in your browser whenever a tool can safely and reliably do so.</p>
      <h2>Our principles</h2>
      <ul><li>Free access to the core tools.</li><li>Clear, straightforward interfaces.</li><li>Privacy-conscious processing.</li><li>Useful features instead of unnecessary complexity.</li></ul>
    </main>
  );
}
