import React from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight, ShieldCheck, Globe } from "lucide-react";
import AdBanner from "./AdBanner";
import { AD_SLOTS } from "@/lib/ads";
import { getRelatedTools, getToolBySlug } from "@/lib/tools-registry";

export interface FAQItem {
  question: string;
  answer: string;
}

interface ToolLayoutProps {
  title: string;
  description: string;
  adSlotId: string;
  children: React.ReactNode;
  guideTitle: string;
  guideSteps: string[];
  faqs: FAQItem[];
  slug?: string;
}

export default function ToolLayout({
  title,
  description,
  adSlotId,
  children,
  guideTitle,
  guideSteps,
  faqs,
  slug,
}: ToolLayoutProps) {
  const toolMeta = slug ? getToolBySlug(slug) : undefined;
  const relatedTools = slug ? getRelatedTools(slug) : [];
  const isProxyTool = toolMeta?.processingMode === "proxy";

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <article className="mx-auto w-full max-w-6xl space-y-6 px-3 py-4 sm:space-y-8 sm:px-6 sm:py-6 lg:px-8">
      {/* Structured Data for Google Rich Results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500 sm:text-sm"
      >
        <Link href="/" className="hover:text-indigo-600">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
        {toolMeta && (
          <>
            <span>{toolMeta.category}</span>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          </>
        )}
        <span className="text-slate-800">{title}</span>
      </nav>

      {/* Tool Header */}
      <header className="space-y-2 text-left sm:space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          {toolMeta?.badge && (
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
              {toolMeta.badge}
            </span>
          )}
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${
              isProxyTool
                ? "bg-amber-50 text-amber-800"
                : "bg-indigo-50 text-indigo-700"
            }`}
          >
            {isProxyTool ? (
              <>
                <Globe className="h-3.5 w-3.5" /> Stateless Proxy (CORS Relay)
              </>
            ) : (
              <>
                <ShieldCheck className="h-3.5 w-3.5" /> Processed Locally in Browser
              </>
            )}
          </span>
        </div>

        <h1 className="text-2xl font-extrabold tracking-tight text-slate-400 sm:text-3xl md:text-4xl">
          {title}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
          {description}
        </p>
      </header>

      {/* Responsive banner above the tool workspace */}
      <AdBanner
        dataAdSlot={AD_SLOTS.toolTop}
        dataAdFormat="horizontal"
        placement="Tool page top banner"
        minHeight="min-h-[90px] sm:min-h-[100px]"
      />

      {/* Tool workspace with an optional desktop-only ad rail */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
        <section className="w-full min-w-0 overflow-x-auto rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-5 lg:p-6">
          <div className="min-w-0 w-full">{children}</div>
        </section>
        {AD_SLOTS.toolSidebar && (
          <aside className="hidden xl:block" aria-label="Advertisement">
            <div className="sticky top-24 rounded-xl border border-slate-200 bg-white p-3">
              <AdBanner
                dataAdSlot={AD_SLOTS.toolSidebar}
                dataAdFormat="rectangle"
                placement="Desktop sidebar"
                minHeight="min-h-[250px]"
                className="my-0"
              />
            </div>
          </aside>
        )}
      </div>

      {/* Responsive display unit after the interactive workspace */}
      <AdBanner
        dataAdSlot={AD_SLOTS.toolBottom}
        dataAdFormat="horizontal"
        placement="Below tool workspace"
        minHeight="min-h-[90px] sm:min-h-[100px]"
      />

      {/* SEO Content & Usage Guide */}
      <section className="grid grid-cols-1 gap-6 rounded-xl border border-slate-200 bg-white p-4 sm:gap-8 sm:p-6 lg:grid-cols-2 lg:p-8">
        <div className="min-w-0 space-y-4">
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
            {guideTitle}
          </h2>
          <ol className="list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
            {guideSteps.map((step, index) => (
              <li key={index} className="break-words">
                {step}
              </li>
            ))}
          </ol>

          <AdBanner
            dataAdSlot={AD_SLOTS.toolGuide}
            dataAdFormat="auto"
            placement="Within the tool guide"
            minHeight="min-h-[120px]"
          />

          {isProxyTool ? (
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-900 sm:p-4 sm:text-sm">
              <strong>Proxy Transparency Notice:</strong> To bypass browser CORS
              restrictions, live API requests and their headers or credentials
              pass briefly through our stateless relay endpoint. Requests are
              not stored or logged on our servers.
            </div>
          ) : (
            <div className="rounded-lg border border-indigo-100 bg-indigo-50 p-3.5 text-xs leading-relaxed text-indigo-900 sm:p-4 sm:text-sm">
              <strong>Privacy-First Processing:</strong> Your data is processed
              locally in your browser and is not uploaded to our servers.
            </div>
          )}
        </div>

        <div className="min-w-0 space-y-4">
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="rounded-lg border border-slate-100 bg-slate-50 p-3.5 sm:p-4"
              >
                <h3 className="break-words text-sm font-semibold text-slate-900 sm:text-[15px]">
                  {faq.question}
                </h3>
                <p className="mt-1.5 break-words text-sm leading-relaxed text-slate-600">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AdBanner
        dataAdSlot={AD_SLOTS.toolMultiplex}
        dataAdFormat="autorelaxed"
        placement="Related content recommendations"
        minHeight="min-h-[250px]"
      />

      {/* Related Tools Internal Linking */}
      {relatedTools.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-200 sm:text-xl">
            Related Free Tools
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedTools.map((tool) => (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-indigo-300 hover:shadow-md"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
                    {tool.category}
                  </span>
                  <h3 className="mt-1 text-sm font-bold text-slate-900 group-hover:text-indigo-600 sm:text-base">
                    {tool.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {tool.shortDescription}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600">
                  Open Tool{" "}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}