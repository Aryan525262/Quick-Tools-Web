import type { Metadata } from "next";
import ToolPageLayout from "@/components/ToolPageLayout";
import JsonFormatter from "@/components/tools/JsonFormatter";

export const metadata: Metadata = {
  title: "Free JSON Formatter & Validator Online | QuickTools.dev",
  description: "Format, minify, and validate JSON online for free. Your data stays in your browser and is not uploaded to QuickTools.dev.",
};

export default function JsonFormatterPage() {
  return (
    <ToolPageLayout category="Developer" title="JSON Formatter & Validator" description="Make JSON easier to read, minify it for compact output, or check whether it is valid." privacyNote="Your JSON is processed locally in your browser.">
      <JsonFormatter />
    </ToolPageLayout>
  );
}
