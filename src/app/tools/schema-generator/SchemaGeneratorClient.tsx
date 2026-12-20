"use client";

import { useState } from "react";
import { Check, Copy, Plus, Trash2 } from "lucide-react";

interface FAQPair {
  question: string;
  answer: string;
}

export default function SchemaGeneratorClient() {
  const [faqs, setFaqs] = useState<FAQPair[]>([
    {
      question: "How does client-side processing protect my data?",
      answer: "All operations run inside your browser memory without uploading files to external servers.",
    },
  ]);
  const [copied, setCopied] = useState(false);

  const updateFaq = (index: number, field: keyof FAQPair, value: string) => {
    const updated = [...faqs];
    updated[index][field] = value;
    setFaqs(updated);
  };

  const addFaq = () => {
    setFaqs([...faqs, { question: "", answer: "" }]);
  };

  const removeFaq = (index: number) => {
    if (faqs.length === 1) return;
    setFaqs(faqs.filter((_, i) => i !== index));
  };

  const schemaObject = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs
      .filter((item) => item.question.trim() && item.answer.trim())
      .map((item) => ({
        "@type": "Question",
        name: item.question.trim(),
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer.trim(),
        },
      })),
  };

  const scriptOutput = `<script type="application/ld+json">\n${JSON.stringify(
    schemaObject,
    null,
    2
  )}\n</script>`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(scriptOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Left: Dynamic Question/Answer Builder */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">
            FAQ Questions &amp; Answers
          </span>
          <button
            onClick={addFaq}
            className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
          >
            <Plus className="h-3.5 w-3.5" /> Add Question
          </button>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="space-y-2.5 rounded-lg border border-slate-200 bg-slate-50 p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500">Item #{idx + 1}</span>
                {faqs.length > 1 && (
                  <button
                    onClick={() => removeFaq(idx)}
                    className="text-rose-600 hover:text-rose-700"
                    title="Remove item"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
              <input
                type="text"
                value={faq.question}
                onChange={(e) => updateFaq(idx, "question", e.target.value)}
                placeholder="Enter question..."
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
              />
              <textarea
                rows={2}
                value={faq.answer}
                onChange={(e) => updateFaq(idx, "answer", e.target.value)}
                placeholder="Enter concise answer..."
                className="w-full resize-none rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Right: Generated JSON-LD Script */}
      <div className="flex flex-col space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">
            Ready-to-Paste JSON-LD Script
          </span>
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            {copied ? "Copied Script!" : "Copy Code"}
          </button>
        </div>

        <pre className="h-full min-h-[320px] overflow-auto rounded-lg border border-slate-300 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-emerald-300">
          {scriptOutput}
        </pre>
      </div>
    </div>
  );
}