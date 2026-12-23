"use client";

import { Fragment, useMemo, useState } from "react";
import AdBanner from "@/components/AdBanner";
import { AD_SLOTS } from "@/lib/ads";
import Link from "next/link";
import { ArrowRight, Globe, Search, ShieldCheck, X } from "lucide-react";
import { TOOLS_REGISTRY, ToolMetadata } from "@/lib/tools-registry";

const CATEGORIES = ["All", "Developer", "Files & Media", "AI & Text"] as const;

export default function ToolsDirectory() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredTools = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return TOOLS_REGISTRY.filter((tool: ToolMetadata) => {
      const matchesCategory =
        selectedCategory === "All" || tool.category === selectedCategory;

      if (!query) return matchesCategory;

      const matchesTitle = tool.title.toLowerCase().includes(query);
      const matchesDesc = tool.shortDescription.toLowerCase().includes(query);
      const matchesCategoryText = tool.category.toLowerCase().includes(query);
      const matchesKeywords =
        tool.keywords?.some((kw) => kw.toLowerCase().includes(query)) ?? false;

      return (
        matchesCategory &&
        (matchesTitle || matchesDesc || matchesCategoryText || matchesKeywords)
      );
    });
  }, [searchQuery, selectedCategory]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
  };

  return (
    <div id="tools" className="space-y-8">
      {/* Hero Section */}
      <section className="rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900 px-6 py-12 text-center text-white shadow-md sm:px-12">
        <div className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-medium text-indigo-100 backdrop-blur-xs">
          <ShieldCheck className="h-4 w-4 text-emerald-300" />
          Free Forever • No Login • Privacy-First Tools
        </div>
        <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
          Free Tools. No Subscriptions. No Compromises.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm text-indigo-100 sm:text-base">
          Format JSON, compress images, decode JWTs, merge PDFs, and inspect
          APIs quickly in your browser. No accounts or paid tiers required.
        </p>

        {/* Live Search Input */}
        <div className="relative mx-auto mt-8 max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tools (e.g., JSON, WebP, PDF, JWT, CORS)..."
            aria-label="Search free online tools"
            className="w-full rounded-xl border-0 bg-white py-3.5 pl-12 pr-10 text-sm text-slate-900 shadow-lg placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-300 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-3 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </section>

      {/* Category Filter Pills & Result Count */}
      <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                selectedCategory === category
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <p className="text-xs font-medium text-slate-500">
          Showing {filteredTools.length} of {TOOLS_REGISTRY.length} tools
        </p>
      </div>

      {/* Tools Grid */}
      {filteredTools.length === 0 ? (
        <div className="space-y-3 rounded-xl border border-slate-200 bg-white py-12 text-center text-slate-500">
          <p>No tools matched &ldquo;{searchQuery}&rdquo;.</p>
          <button
            type="button"
            onClick={clearFilters}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-2">
          {filteredTools.map((tool, index) => {
            const isProxyTool = tool.processingMode === "proxy";
            return (
              <Fragment key={tool.slug}>
              <Link
                href={`/tools/${tool.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                      {tool.category}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {isProxyTool && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800">
                          <Globe className="h-3 w-3" /> Proxy Relay
                        </span>
                      )}
                      {tool.badge && (
                        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                          {tool.badge}
                        </span>
                      )}
                    </div>
                  </div>
                  <h2 className="mt-2 text-lg font-bold text-slate-900 group-hover:text-indigo-600">
                    {tool.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {tool.shortDescription}
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-indigo-600">
                  Open Tool{" "}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
              {index === 5 && selectedCategory === "All" && !searchQuery.trim() && (
                <div className="col-span-full">
                  <AdBanner
                    dataAdSlot={AD_SLOTS.homeFeed}
                    dataAdFormat="auto"
                    placement="Between tool cards"
                    minHeight="min-h-[120px]"
                  />
                </div>
              )}
              </Fragment>
            );
          })}
        </div>
      )}
    </div>
  );
}