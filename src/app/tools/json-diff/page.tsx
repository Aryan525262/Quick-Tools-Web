import type { Metadata } from "next";
import ToolLayout from "@/components/ToolLayout";
import { JsonDiffTool } from "@/components/developer-tools/DeveloperToolsClient";

export const metadata: Metadata = {
  title: "Free JSON Diff & Compare | QuickTools",
  description: "Compare two JSON documents and identify added, removed, and changed values by path.",
};

export default function Page() {
  return (
    <ToolLayout
      slug="json-diff"
      title="JSON Diff & Compare"
      description="Compare two JSON documents and identify added, removed, and changed values by path."
      adSlotId="4455667788"
      guideTitle="Compare JSON documents"
      guideSteps={[
        "Paste the original and updated JSON. Differences are shown by JSON path, including added and removed keys.",
        "Review the output and make any changes you need.",
        "Copy the result or download it to your device. Processing happens locally in your browser.",
      ]}
      faqs={[{ question: "Is JSON comparison performed on a server?", answer: "No. Both documents are parsed and compared locally in your browser." }]}
    >
      <JsonDiffTool />
    </ToolLayout>
  );
}
