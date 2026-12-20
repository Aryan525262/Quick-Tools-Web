import Link from "next/link";
import ToolsDirectory from "@/components/ToolsDirectory";
import { tools } from "@/lib/tools-registry";

export default function Home() {
  const featuredTools = tools.filter((tool) => tool.featured);

  return (
    <main>
      <section className="hero-section">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />
        <div className="site-container hero-content">
          <div className="hero-badge"><span className="live-dot" /> A simpler way to get things done</div>
          <h1>Small tasks.<br /><span>Made simpler.</span></h1>
          <p className="hero-description">A growing collection of free, practical online tools for developers and everyday work. No subscriptions. No unnecessary accounts.</p>
          <div className="hero-actions">
            <Link href="#tools" className="button-primary">Explore all tools <span aria-hidden="true">↓</span></Link>
            <span className="hero-trust"><span aria-hidden="true">◈</span> Privacy-conscious by design</span>
          </div>
          <div className="hero-preview" aria-label="Featured free tools">
            {featuredTools.map((tool) => (
              <Link href={`/tools/${tool.slug}`} className="preview-item" key={tool.slug}>
                <span className="preview-icon">{tool.icon}</span>
                <span><strong>{tool.name}</strong><small>Free browser tool</small></span>
                <span className="preview-arrow" aria-hidden="true">↗</span>
              </Link>
            ))}
            <div className="preview-note"><span>✳</span><span>More useful tools are on the way.</span></div>
          </div>
          <div className="hero-bottom-line"><span>BUILT FOR EVERYDAY WORKFLOWS</span><span>FREE TO USE · NO SIGN-UP</span></div>
        </div>
      </section>

      <section className="benefits-strip">
        <div className="site-container benefits-grid">
          <div><span className="benefit-icon">◇</span><span><strong>Free by design</strong><small>No subscriptions or paywalls.</small></span></div>
          <div><span className="benefit-icon">⌘</span><span><strong>Quick and simple</strong><small>Get to the result without friction.</small></span></div>
          <div><span className="benefit-icon">◎</span><span><strong>Privacy-minded</strong><small>Browser processing where possible.</small></span></div>
        </div>
      </section>

      <div className="site-container"><ToolsDirectory /></div>

      <section className="closing-cta">
        <div className="site-container closing-inner">
          <div><p className="eyebrow">BUILT TO BE USEFUL</p><h2>Less busywork.<br /><span>More making things happen.</span></h2></div>
          <Link href="#tools" className="button-secondary">Browse the toolbox ↗</Link>
        </div>
      </section>
    </main>
  );
}
