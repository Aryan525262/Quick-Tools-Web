import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About QuickTools.dev",
  description:
    "About QuickTools.dev — building fast, browser-based developer and productivity utilities without paywalls or server uploads.",
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
      <h1 className="text-3xl font-extrabold text-slate-900">About QuickTools.dev</h1>
      <p className="text-sm leading-relaxed text-slate-700">
        QuickTools.dev was created to solve a common frustration: simple everyday tasks
        like formatting a JSON payload, shrinking an image under 100 KB, or merging two
        PDFs often force users onto slow websites cluttered with paywalls, watermarks, or
        invasive file uploads.
      </p>
      <p className="text-sm leading-relaxed text-slate-700">
        Every utility on this platform runs locally inside your browser tab, giving
        developers, students, and creators instant results while keeping sensitive
        documents strictly on their own devices.
      </p>
    </article>
  );
}