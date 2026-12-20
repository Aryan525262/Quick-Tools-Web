import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | QuickTools.dev",
  description: "Read how QuickTools.dev approaches privacy and local browser-based tool processing.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="site-container content-page">
      <p className="eyebrow">YOUR PRIVACY</p>
      <h1>Privacy Policy</h1>
      <p className="muted-copy">Last updated: December 20, 2026</p>
      <p>QuickTools.dev is designed to provide practical online utilities while minimizing the information users need to share with us. This page describes the current intended behavior of the website and must be updated whenever analytics, advertising, hosting, or other third-party services are introduced.</p>
      <h2>Information you enter into tools</h2>
      <p>The JSON Formatter and JWT Decoder currently process the content you enter locally in your browser. Their input is not intentionally transmitted to QuickTools.dev servers by these tools.</p>
      <h2>Cookies and analytics</h2>
      <p>Advertising and analytics integrations are not included in the current codebase. If these services are introduced, this policy and the site's consent experience must be updated before they are activated where required.</p>
      <h2>Third-party services</h2>
      <p>Links to external websites may be provided. Their privacy practices are governed by their own policies. QuickTools.dev is not responsible for the privacy practices of external websites.</p>
      <h2>Changes to this policy</h2>
      <p>This policy will be updated when the website's features or data practices change. Do not treat this initial policy as a substitute for a jurisdiction-specific legal review before public launch.</p>
      <h2>Contact</h2>
      <p>For questions or corrections, use the project contact page.</p>
    </main>
  );
}
