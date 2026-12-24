"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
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
  const [mounted, setMounted] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>("Developer tools");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        requestAnimationFrame(() => menuButtonRef.current?.focus());
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const closeMobile = () => {
    setMobileOpen(false);
    requestAnimationFrame(() => menuButtonRef.current?.focus());
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="shrink-0 text-xl font-extrabold tracking-tight text-indigo-600"
        >
          QuickTools<span className="text-slate-900">.dev</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          <Link
            href="/#tools"
            className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-indigo-700"
          >
            All tools
          </Link>
          <div className="group relative">
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-indigo-700"
            >
              Explore <ChevronDown className="h-4 w-4" />
            </button>
            <div className="invisible absolute left-0 top-full z-50 mt-2 w-[620px] rounded-2xl border border-slate-200 bg-white p-4 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="grid grid-cols-3 gap-4">
                {navigationGroups.map((group) => {
                  const Icon = group.icon;
                  return (
                    <div key={group.title} className="space-y-3">
                      <Link
                        href={group.href}
                        className="flex items-center gap-2 text-sm font-bold text-slate-900 hover:text-indigo-700"
                      >
                        <Icon className="h-4 w-4 text-indigo-600" />
                        {group.title}
                      </Link>
                      <p className="text-xs leading-relaxed text-slate-500">
                        {group.description}
                      </p>
                      <ul className="space-y-2">
                        {group.links.map(([label, href]) => (
                          <li key={href}>
                            <Link
                              href={href}
                              className="text-xs font-medium text-slate-600 hover:text-indigo-700"
                            >
                              {label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <Link
            href="/about"
            className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-indigo-700"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-indigo-700"
          >
            Contact
          </Link>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="/tools/json-formatter"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            Try a popular tool
          </Link>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {mounted &&
        mobileOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-nav-title"
          >
            <div
              aria-hidden="true"
              onClick={closeMobile}
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-[2px]"
            />
            <aside
              id="mobile-navigation"
              className="fixed inset-y-0 left-0 flex w-[min(88vw,360px)] flex-col bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                <Link
                  id="mobile-nav-title"
                  href="/"
                  onClick={closeMobile}
                  className="text-lg font-extrabold text-indigo-600"
                >
                  QuickTools<span className="text-slate-900">.dev</span>
                </Link>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeMobile}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto overscroll-contain px-5 py-5">
                <Link
                  href="/#tools"
                  onClick={closeMobile}
                  className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-bold text-slate-800 hover:bg-indigo-50 hover:text-indigo-700"
                >
                  <Home className="h-4 w-4" /> All tools
                </Link>

                {navigationGroups.map((group) => {
                  const Icon = group.icon;
                  const isOpen = openGroup === group.title;
                  return (
                    <section
                      key={group.title}
                      className="rounded-xl border border-slate-200/80"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenGroup(isOpen ? null : group.title)}
                        className="flex min-h-11 w-full items-center justify-between px-3 py-2.5 text-left text-xs font-bold uppercase tracking-wider text-slate-700"
                      >
                        <span className="flex items-center gap-2">
                          <Icon className="h-4 w-4 text-indigo-600" /> {group.title}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="space-y-1 px-2 pb-2">
                          <Link
                            href={group.href}
                            onClick={closeMobile}
                            className="flex min-h-11 items-center rounded-lg px-3 text-xs font-semibold text-indigo-600 hover:bg-indigo-50"
                          >
                            Overview: {group.title}
                          </Link>
                          {group.links.map(([label, href]) => (
                            <Link
                              key={href}
                              href={href}
                              onClick={closeMobile}
                              className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
                            >
                              {label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </section>
                  );
                })}

                <section className="space-y-2 border-t border-slate-200 pt-4">
                  <p className="px-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Quick links
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {popularLinks.map(([label, href]) => (
                      <Link
                        key={href}
                        href={href}
                        onClick={closeMobile}
                        className="flex min-h-11 items-center rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-indigo-300 hover:text-indigo-700"
                      >
                        {label}
                      </Link>
                    ))}
                  </div>
                </section>

                <div className="flex flex-wrap gap-3 border-t border-slate-200 pt-4 text-sm font-medium text-slate-600">
                  <Link
                    href="/about"
                    onClick={closeMobile}
                    className="inline-flex min-h-11 items-center gap-2 px-1"
                  >
                    <Info className="h-4 w-4" /> About
                  </Link>
                  <Link
                    href="/contact"
                    onClick={closeMobile}
                    className="inline-flex min-h-11 items-center gap-2 px-1"
                  >
                    <Mail className="h-4 w-4" /> Contact
                  </Link>
                  <Link
                    href="/privacy-policy"
                    onClick={closeMobile}
                    className="inline-flex min-h-11 items-center gap-2 px-1"
                  >
                    <ShieldCheck className="h-4 w-4" /> Privacy
                  </Link>
                </div>
              </div>

              <div className="border-t border-slate-200 p-4">
                <Link
                  href="/tools/json-formatter"
                  onClick={closeMobile}
                  className="flex min-h-11 w-full items-center justify-center rounded-lg bg-indigo-600 px-4 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                  Try a popular tool
                </Link>
              </div>
            </aside>
          </div>,
          document.body
        )}
    </header>
  );
}