import type { Metadata } from "next";
import ToolLayout from "@/components/ToolLayout";
import { SqlWorkspaceTool } from "@/components/developer-tools/DeveloperToolsClient";

export const metadata: Metadata = {
  title: "Free SQL Query Workspace | QuickTools",
  description: "Practice SQL queries against a local sample employees table with instant results.",
};

export default function Page() {
  return (
    <ToolLayout
      slug="sql-workspace"
      title="SQL Query Workspace"
      description="Practice SQL queries against a local sample employees table with instant results."
      adSlotId="4455667788"
      guideTitle="Practice SQL queries"
      guideSteps={[
        "Use the sample employees table to practice basic SELECT statements with a simple WHERE comparison, ORDER BY, and LIMIT.",
        "Review the output and make any changes you need.",
        "Copy the result or download it to your device. Processing happens locally in your browser.",
      ]}
      faqs={[{ question: "Is this a full SQL database?", answer: "No. This is a small browser-based learning evaluator with a limited SQL subset, not a full SQL engine." }]}
    >
      <SqlWorkspaceTool />
    </ToolLayout>
  );
}
