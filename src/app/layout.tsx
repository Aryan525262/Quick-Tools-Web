import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import "./globals.css";
import CurrentYear from "@/components/CurrentYear";

const adClientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

export const metadata: Metadata = {
  title: {
    default:
      "QuickTools — Fast, Privacy-First Online Developer & File Utilities",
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
        {process.env.NODE_ENV === "production" && adClientId && (
          <Script
            strategy="afterInteractive"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adClientId}`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <Link
              href="/"
              className="text-xl font-bold tracking-tight text-indigo-600"
            >
              QuickTools<span className="text-slate-800">.dev</span>
            </Link>
            <nav className="flex gap-6 text-sm font-medium text-slate-600">
              <Link href="/tools/json-formatter" className="hover:text-indigo-600">
                JSON Formatter
              </Link>
              <Link
                href="/tools/image-compressor"
                className="hover:text-indigo-600"
              >
                Image Compressor
              </Link>
            </nav>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>

        <footer className="mt-16 border-t border-slate-200 bg-white py-8 text-sm text-slate-500">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row">
            <p>
              © <CurrentYear /> QuickTools.dev — Processed locally in your
              browser.
            </p>
            <div className="flex gap-6 font-medium text-slate-600">
              <Link href="/about" className="hover:text-indigo-600">
                About
              </Link>
              <Link href="/contact" className="hover:text-indigo-600">
                Contact
              </Link>
              <Link href="/privacy-policy" className="hover:text-indigo-600">
                Privacy Policy
              </Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
