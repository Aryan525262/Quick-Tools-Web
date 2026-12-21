import type { Metadata } from "next";
import ToolLayout from "@/components/ToolLayout";
import { CodeFormatterTool } from "@/components/developer-tools/DeveloperToolsClient";

export const metadata: Metadata = {
  title: "Free Multi-language Code Formatter | QuickTools",
  description: "Format JSON, JavaScript, TypeScript, HTML, and CSS snippets in your browser.",
};

export default function Page() {
  return (
    <ToolLayout
      slug="code-formatter"
      title="Multi-language Code Formatter"
      description="Format JSON, JavaScript, TypeScript, HTML, and CSS snippets in your browser."
      adSlotId="4455667788"
      guideTitle="Format code snippets"
      guideSteps={[
        "Choose a language, paste your source, and format it. JavaScript, TypeScript, HTML and CSS formatting is basic, not a full parser.",
        "Review the output and make any changes you need.",
        "Copy the result or download it to your device. Processing happens locally in your browser.",
      ]}
      faqs={[{ question: "Does this replace Prettier or ESLint?", answer: "No. It is a lightweight quick formatter, not a complete parser or linting engine." }]}
    >
      <CodeFormatterTool />
    </ToolLayout>
  );
}
