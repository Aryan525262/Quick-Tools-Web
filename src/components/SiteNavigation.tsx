"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Code2,
  FileImage,
  Home,
  Info,
  Mail,
  Menu,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

const navigationGroups = [
  {
    title: "Developer tools",
    description: "Utilities for coding and APIs",
    href: "/tools/code-formatter",
    icon: Code2,
    links: [
      ["JSON Formatter", "/tools/json-formatter"],
      ["JSON Diff", "/tools/json-diff"],
      ["API Explorer", "/tools/api-explorer"],
      ["Regex Playground", "/tools/regex-playground"],
      ["SQL Workspace", "/tools/sql-workspace"],
      ["JWT Decoder", "/tools/jwt-decoder"],
    ],
  },
  {
    title: "Files & media",
    description: "Work with documents and images",
    href: "/tools/image-compressor",
    icon: FileImage,
    links: [
      ["Image Compressor", "/tools/image-compressor"],
      ["PDF Merger", "/tools/pdf-merger"],
      ["QR Generator", "/tools/qr-generator"],
    ],
  },
  {
    title: "AI & text",
    description: "Text and AI productivity utilities",
    href: "/tools/token-counter",
    icon: Sparkles,
    links: [
      ["Token Counter", "/tools/token-counter"],
      ["README Generator", "/tools/readme-generator"],
      ["Schema Generator", "/tools/schema-generator"],
    ],
  },
] as const;

const popularLinks = [
  ["JSON Formatter", "/tools/json-formatter"],
  ["Image Compressor", "/tools/image-compressor"],
  ["PDF Merger", "/tools/pdf-merger"],
  ["SQL Workspace", "/tools/sql-workspace"],
] as const;

export default function SiteNavigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" onClick={closeMobile} className="shrink-0 text-xl font-extrabold tracking-tight text-indigo-600">
          QuickTools<span className="text-slate-900">.dev</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          <Link href="/#tools" className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-indigo-700">
            All tools
          </Link>
          <div className="group relative">
            <button type="button" className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-indigo-700">
              Explore <ChevronDown className="h-4 w-4" />
            </button>
            <div className="invisible absolute left-0 top-full z-50 mt-2 w-[620px] rounded-2xl border border-slate-200 bg-white p-4 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="grid grid-cols-3 gap-4">
                {navigationGroups.map((group) => {
                  const Icon = group.icon;
                  return (
                    <div key={group.title} className="space-y-3">
                      <Link href={group.href} className="flex items-center gap-2 text-sm font-bold text-slate-900 hover:text-indigo-700">
                        <Icon className="h-4 w-4 text-indigo-600" />
                        {group.title}
                      </Link>
                      <p className="text-xs leading-relaxed text-slate-500">{group.description}</p>
                      <ul className="space-y-2">
                        {group.links.map(([label, href]) => (
                          <li key={href}>
                            <Link href={href} className="text-xs font-medium text-slate-600 hover:text-indigo-700">{label}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <Link href="/about" className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-indigo-700">About</Link>
          <Link href="/contact" className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-indigo-700">Contact</Link>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link href="/tools/json-formatter" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700">
            Try a popular tool
          </Link>
        </div>

        <button type="button" onClick={() => setMobileOpen(true)} aria-label="Open navigation menu" aria-expanded={mobileOpen} aria-controls="mobile-navigation" className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 lg:hidden">
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" aria-label="Close navigation menu" onClick={closeMobile} className="absolute inset-0 bg-slate-950/50" />
          <aside id="mobile-navigation" aria-label="Mobile navigation" className="absolute inset-y-0 left-0 flex w-[min(88vw,360px)] flex-col overflow-y-auto bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <Link href="/" onClick={closeMobile} className="text-lg font-extrabold text-indigo-600">
                QuickTools<span className="text-slate-900">.dev</span>
              </Link>
              <button type="button" onClick={closeMobile} aria-label="Close navigation menu" className="rounded-lg p-2 text-slate-600 hover:bg-slate-100">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6 px-5 py-5">
              <Link href="/#tools" onClick={closeMobile} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-bold text-slate-800 hover:bg-indigo-50 hover:text-indigo-700">
                <Home className="h-4 w-4" /> All tools
              </Link>

              {navigationGroups.map((group) => {
                const Icon = group.icon;
                return (
                  <section key={group.title} className="space-y-2">
                    <Link href={group.href} onClick={closeMobile} className="flex items-center gap-2 px-3 text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-indigo-700">
                      <Icon className="h-4 w-4" /> {group.title}
                    </Link>
                    <div className="grid grid-cols-1 gap-1">
                      {group.links.map(([label, href]) => (
                        <Link key={href} href={href} onClick={closeMobile} className="rounded-lg py-2 pl-10 pr-3 text-sm font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700">
                          {label}
                        </Link>
                      ))}
                    </div>
                  </section>
                );
              })}

              <section className="space-y-2 border-t border-slate-200 pt-4">
                <p className="px-3 text-xs font-bold uppercase tracking-wider text-slate-500">Quick links</p>
                <div className="grid grid-cols-2 gap-2">
                  {popularLinks.map(([label, href]) => (
                    <Link key={href} href={href} onClick={closeMobile} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-indigo-300 hover:text-indigo-700">
                      {label}
                    </Link>
                  ))}
                </div>
              </section>

              <div className="flex flex-wrap gap-4 border-t border-slate-200 pt-4 text-sm font-medium text-slate-600">
                <Link href="/about" onClick={closeMobile} className="inline-flex items-center gap-2"><Info className="h-4 w-4" /> About</Link>
                <Link href="/contact" onClick={closeMobile} className="inline-flex items-center gap-2"><Mail className="h-4 w-4" /> Contact</Link>
                <Link href="/privacy-policy" onClick={closeMobile} className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> Privacy</Link>
              </div>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
