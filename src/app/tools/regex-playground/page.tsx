import type { Metadata } from "next";
import ToolLayout from "@/components/ToolLayout";
import { RegexPlaygroundTool } from "@/components/developer-tools/DeveloperToolsClient";

export const metadata: Metadata = {
  title: "Free Regex Playground & Tester | QuickTools",
  description: "Test regular expressions, inspect capture groups, and preview replacement strings.",
};

export default function Page() {
  return (
    <ToolLayout
      slug="regex-playground"
      title="Regex Playground & Tester"
      description="Test regular expressions, inspect capture groups, and preview replacement strings."
      adSlotId="4455667788"
      guideTitle="Test regular expressions"
      guideSteps={[
        "Enter a pattern and flags, paste test text, and inspect matches, indexes, capture groups, and replacement output.",
        "Review the output and make any changes you need.",
        "Copy the result or download it to your device. Processing happens locally in your browser.",
      ]}
      faqs={[{ question: "Are my patterns uploaded?", answer: "No. Regular expressions run in your browser using JavaScript RegExp." }]}
    >
      <RegexPlaygroundTool />
    </ToolLayout>
  );
}
