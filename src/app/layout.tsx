import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import "./globals.css";
import CurrentYear from "@/components/CurrentYear";
import SiteNavigation from "@/components/SiteNavigation";
import { ADSENSE_CLIENT_ID, isAdSenseScriptEnabled } from "@/lib/ads";

export const metadata: Metadata = {
  title: {
    default: "QuickTools — Fast, Privacy-First Online Developer & File Utilities",
    template: "%s | QuickTools",
  },
  description:
    "Free browser-based developer and file utilities. Format JSON, compress images, and decode tokens 100% client-side with zero server uploads.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {isAdSenseScriptEnabled && (
          <Script
            id="google-adsense"
            strategy="afterInteractive"
            async
            src={\`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=\${ADSENSE_CLIENT_ID}\`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <SiteNavigation />

        <main className="mx-auto min-h-[60vh] max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
          {children}
        </main>

        <footer className="mt-16 border-t border-slate-200 bg-white py-8 text-sm text-slate-500">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
            <p>
              © <CurrentYear /> QuickTools.dev — Processed locally in your browser.
            </p>
            <div className="flex flex-wrap justify-center gap-6 font-medium text-slate-600">
              <Link href="/about" className="hover:text-indigo-600">About</Link>
              <Link href="/contact" className="hover:text-indigo-600">Contact</Link>
              <Link href="/privacy-policy" className="hover:text-indigo-600">Privacy Policy</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
