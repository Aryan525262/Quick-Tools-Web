import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how QuickTools.dev protects your data with client-side processing and how Google AdSense cookies operate on this website.",
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
      <h1 className="text-3xl font-extrabold text-slate-900">Privacy Policy</h1>
      <p className="text-xs text-slate-500">Last Updated: December 2026</p>

      <section className="space-y-2 text-sm leading-relaxed text-slate-700">
        <h2 className="text-lg font-bold text-slate-900">1. Client-Side Data Processing</h2>
        <p>
          QuickTools.dev is engineered as a privacy-first utility platform. All file
          compressions, PDF merges, JSON formatting, and token inspections run directly
          inside your web browser using JavaScript and WebAssembly. Your files, text
          inputs, and tokens are never uploaded to, stored on, or logged by our servers.
        </p>
      </section>

      <section className="space-y-2 text-sm leading-relaxed text-slate-700">
        <h2 className="text-lg font-bold text-slate-900">
          2. Google AdSense &amp; Third-Party Advertising Cookies
        </h2>
        <p>
          We use Google AdSense to display advertisements and keep these utilities free.
          Google, as a third-party vendor, uses cookies—including the DoubleClick DART
          cookie—to serve ads based on your prior visits to this website or other websites
          on the internet.
        </p>
        <p>
          You may opt out of personalized advertising by visiting{" "}
          <a
            href="https://adssettings.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-indigo-600 underline"
          >
            Google Ads Settings
          </a>
          .
        </p>
      </section>

      <section className="space-y-2 text-sm leading-relaxed text-slate-700">
        <h2 className="text-lg font-bold text-slate-900">3. Analytics &amp; Log Files</h2>
        <p>
          Like most standard web servers, our hosting provider may collect anonymized
          technical telemetry (browser type, referring page, and aggregate page views) to
          maintain uptime and diagnose performance bottlenecks.
        </p>
      </section>
    </article>
  );
}