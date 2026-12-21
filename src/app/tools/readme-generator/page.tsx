import type { Metadata } from "next";
import ToolLayout from "@/components/ToolLayout";
import { ReadmeGeneratorTool } from "@/components/developer-tools/DeveloperToolsClient";

export const metadata: Metadata = {
  title: "Free README.md Generator | QuickTools",
  description: "Create a project README with features, setup commands, run instructions, and license details.",
};

export default function Page() {
  return (
    <ToolLayout
      slug="readme-generator"
      title="README.md Generator"
      description="Create a project README with features, setup commands, run instructions, and license details."
      adSlotId="4455667788"
      guideTitle="Create a project README"
      guideSteps={[
        "Fill in your project details, add features one per line, and customize installation and run commands. Preview and download README.md.",
        "Review the output and make any changes you need.",
        "Copy the result or download it to your device. Processing happens locally in your browser.",
      ]}
      faqs={[{ question: "Is the README saved online?", answer: "No. The README is generated in browser memory and downloaded directly to your device." }]}
    >
      <ReadmeGeneratorTool />
    </ToolLayout>
  );
}
