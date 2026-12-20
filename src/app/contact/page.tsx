import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact QuickTools.dev",
  description: "Contact the QuickTools.dev project team with feedback, bug reports, or suggestions.",
};

export default function ContactPage() {
  return (
    <main className="site-container content-page">
      <p className="eyebrow">GET IN TOUCH</p>
      <h1>Help make QuickTools.dev better.</h1>
      <p>Found a bug, have an idea for a tool, or want to share feedback? Open an issue in the public project repository.</p>
      <a className="button-primary inline-button" href="https://github.com/Aryan525262/Quick-Tools-Web/issues" target="_blank" rel="noopener noreferrer">Send feedback on GitHub ↗</a>
      <p className="muted-copy">Please do not include passwords, API keys, private tokens, or sensitive personal information in public issues.</p>
    </main>
  );
}
