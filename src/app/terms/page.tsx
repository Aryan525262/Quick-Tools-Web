import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use | QuickTools.dev",
  description: "Terms for using QuickTools.dev online utilities.",
};

export default function TermsPage() {
  return (
    <main className="site-container content-page">
      <p className="eyebrow">THE IMPORTANT DETAILS</p>
      <h1>Terms of Use</h1>
      <p className="muted-copy">Last updated: December 20, 2026</p>
      <p>By using QuickTools.dev, you agree to use the website lawfully and responsibly. The tools are provided free of charge for general informational and productivity purposes.</p>
      <h2>Use of tools</h2>
      <p>You are responsible for checking the accuracy and suitability of any output before relying on it. Do not use the tools to process information you are not authorized to access or share.</p>
      <h2>Availability</h2>
      <p>We aim to keep the website available and useful, but do not guarantee uninterrupted access, error-free operation, or that every tool will be suitable for every purpose.</p>
      <h2>Third-party services</h2>
      <p>The website may link to third-party services. Those services are governed by their own terms and policies.</p>
      <h2>Changes</h2>
      <p>Features and these terms may change as the website develops. Continued use after an update means you accept the revised terms.</p>
    </main>
  );
}
