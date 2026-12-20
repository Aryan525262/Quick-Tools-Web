import type { Metadata } from "next";
import { Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Report a bug, request a new micro-tool, or reach the QuickTools.dev team.",
};

export default function ContactPage() {
  return (
    <article className="mx-auto max-w-2xl space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
      <h1 className="text-3xl font-extrabold text-slate-900">Contact Us</h1>
      <p className="text-sm leading-relaxed text-slate-700">
        Have a suggestion for a new developer or file utility, found a bug, or have a
        partnership inquiry? Reach out directly via email and we typically respond within
        24–48 hours.
      </p>
      <div className="flex items-center gap-3 rounded-lg border border-indigo-100 bg-indigo-50 p-4 text-sm font-medium text-indigo-900">
        <Mail className="h-5 w-5 text-indigo-600" />
        {/* Replace with your real custom domain email before AdSense review */}
        <span>support@quicktools.dev</span>
      </div>
    </article>
  );
}