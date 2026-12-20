import type { Metadata } from "next";
import ToolPageLayout from "@/components/ToolPageLayout";
import JwtDecoder from "@/components/tools/JwtDecoder";

export const metadata: Metadata = {
  title: "Free JWT Decoder Online | QuickTools.dev",
  description: "Decode JSON Web Token headers and payloads in your browser. No account required. Signature verification is not performed.",
};

export default function JwtDecoderPage() {
  return (
    <ToolPageLayout category="Developer" title="JWT Decoder" description="Inspect the header and payload of a JSON Web Token to understand its claims and structure." privacyNote="JWT decoding happens locally in your browser.">
      <JwtDecoder />
    </ToolPageLayout>
  );
}
