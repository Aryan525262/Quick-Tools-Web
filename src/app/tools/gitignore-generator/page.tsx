import type { Metadata } from "next";
import ToolLayout from "@/components/ToolLayout";
import { GitignoreGeneratorTool } from "@/components/developer-tools/DeveloperToolsClient";

export const metadata: Metadata = {
  title: "Free .gitignore Generator | QuickTools",
  description: "Generate a .gitignore file from common language, framework, OS, and IDE presets.",
};

export default function Page() {
  return (
    <ToolLayout
      slug="gitignore-generator"
      title=".gitignore Generator"
      description="Generate a .gitignore file from common language, framework, OS, and IDE presets."
      adSlotId="4455667788"
      guideTitle="Generate a .gitignore file"
      guideSteps={[
        "Select the technologies and development environments used by your project. Review the generated patterns and download the result as .gitignore.",
        "Review the output and make any changes you need.",
        "Copy the result or download it to your device. Processing happens locally in your browser.",
      ]}
      faqs={[{ question: "Can I combine multiple presets?", answer: "Yes. Select multiple presets; their ignore patterns are combined." }]}
    >
      <GitignoreGeneratorTool />
    </ToolLayout>
  );
}
