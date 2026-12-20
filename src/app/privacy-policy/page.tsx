import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how QuickTools.dev processes data in your browser, how API Explorer requests are proxied, and how advertising cookies operate.",
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
      <h1 className="text-3xl font-extrabold text-slate-900">Privacy Policy</h1>
      <p className="text-xs text-slate-500">Last Updated: December 2026</p>

      <section className="space-y-2 text-sm leading-relaxed text-slate-700">
        <h2 className="text-lg font-bold text-slate-900">1. Browser-Based Tools</h2>
        <p>
          Many QuickTools.dev utilities—including file compression, PDF merging,
          JSON formatting, and token decoding—process your selected files and text
          locally in your browser. Those tools do not need to upload that content to
          our application server.
        </p>
      </section>

      <section className="space-y-2 text-sm leading-relaxed text-slate-700">
        <h2 className="text-lg font-bold text-slate-900">2. API Explorer Requests</h2>
        <p>
          When you use the live API request feature, the endpoint URL (including any query parameters) and any
          authentication headers you provide are sent to our server-side proxy.
          The proxy forwards the request to the API endpoint you selected and
          returns its response. This server-side step is needed to support APIs
          that do not allow browser requests from other websites.
        </p>
        <p>
          Do not enter credentials unless you trust the destination API and have
          permission to access it. QuickTools.dev does not intentionally store
          API credentials or request contents, but the hosting infrastructure
          processes the request. The API Explorer limits supported methods,
          headers, destinations, response size, and request duration.
        </p>
        <p>
          You can also choose “Paste JSON Response” to analyze JSON locally
          without sending an API request through our proxy.
        </p>
      </section>

      <section className="space-y-2 text-sm leading-relaxed text-slate-700">
        <h2 className="text-lg font-bold text-slate-900">
          3. Google AdSense &amp; Third-Party Advertising Cookies
        </h2>
        <p>
          We may use Google AdSense to display advertisements and support free
          access to these utilities. Google and other advertising partners may
          use cookies or similar technologies to serve and measure ads, subject
          to your consent choices and applicable law.
        </p>
        <p>
          You may manage personalized advertising preferences through{" "}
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
        <h2 className="text-lg font-bold text-slate-900">4. Analytics &amp; Log Files</h2>
        <p>
          Our hosting provider may process technical information such as IP
          address, browser type, request metadata, and timestamps to deliver the
          service, protect it from abuse, and diagnose performance issues.
          We do not intentionally include API keys, authorization headers,
          uploaded file contents, or tool input text in application analytics.
        </p>
      </section>
    </article>
  );
}
