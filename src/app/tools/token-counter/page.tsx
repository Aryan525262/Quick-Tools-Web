import type { Metadata } from "next";
import ToolLayout from "@/components/ToolLayout";
import TokenCounterClient from "./TokenCounterClient";

export const metadata: Metadata = {
  title: "Free LLM Token Counter & AI API Cost Calculator",
  description:
    "Count tokens, words, and characters in real time and estimate input API costs across Gemini, GPT, and Claude models.",
};

export default function TokenCounterPage() {
  return (
    <ToolLayout
      title="LLM Token Counter & API Cost Estimator"
      description="Estimate prompt token usage, context window percentage, and input API cost across major AI models—processed locally in your browser."
      adSlotId="4455667788"
      guideTitle="How AI Token Estimation Works"
      guideSteps={[
        "Paste your system prompt, RAG context chunk, or source code into the editor above.",
        "The counter calculates word count, character length, and approximate BPE token count instantaneously.",
        "Compare context window utilization and estimated input cost per request across different model tiers.",
      ]}
      faqs={[
        {
          question: "How many characters equal one LLM token?",
          answer:
            "For standard English prose, 1 token generally equals about 4 characters or 0.75 words. Code, JSON syntax, and non-Latin scripts typically consume slightly more tokens per word.",
        },
        {
          question: "Are my prompts stored or logged?",
          answer:
            "No. All character and token calculations execute locally in browser memory with zero network calls.",
        },
      ]}
    >
      <TokenCounterClient />
    </ToolLayout>
  );
}