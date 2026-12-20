import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const siteUrl = "https://quicktools.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "QuickTools.dev — Free Online Tools",
    template: "%s | QuickTools.dev",
  },
  description: "A growing collection of free online tools for developers, freelancers, and everyday tasks. No subscriptions or account required.",
  applicationName: "QuickTools.dev",
  keywords: ["free online tools", "developer tools", "JSON formatter", "JWT decoder", "productivity tools"],
  openGraph: {
    type: "website",
    siteName: "QuickTools.dev",
    title: "QuickTools.dev — Free Online Tools",
    description: "Useful online tools. No subscriptions. No unnecessary accounts.",
    url: siteUrl,
  },
  twitter: {
    card: "summary",
    title: "QuickTools.dev — Free Online Tools",
    description: "Useful online tools. No subscriptions. No unnecessary accounts.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
