import type { Metadata } from "next";
import ToolLayout from "@/components/ToolLayout";
import QrGeneratorClient from "./QrGeneratorClient";

export const metadata: Metadata = {
  title: "Free Custom QR Code Generator — Download High-Res PNG",
  description:
    "Create static, permanent QR codes for URLs, Wi-Fi, or text with custom colors and instant high-resolution PNG download.",
};

export default function QrGeneratorPage() {
  return (
    <ToolLayout
      title="Custom QR Code Generator"
      description="Generate permanent, high-error-correction QR codes with custom brand colors and download crisp PNG images directly from your browser."
      adSlotId="5566778899"
      guideTitle="How to Create a Permanent Static QR Code"
      guideSteps={[
        "Enter any website URL, payment link, or plain text string into the input box.",
        "Customize the foreground and background colors while keeping high contrast for reliable camera scanning.",
        "Adjust the pixel resolution slider and click 'Download High-Res PNG' for print or digital use.",
      ]}
      faqs={[
        {
          question: "Do QR codes generated here ever expire?",
          answer:
            "No. These are direct static QR codes that encode your URL or text directly into the pattern without any middleman redirect link, meaning they never expire.",
        },
        {
          question: "What error correction level is used?",
          answer:
            "This generator defaults to Level H (30% error recovery), allowing QR codes to remain scannable even if slightly worn or printed on textured surfaces.",
        },
      ]}
    >
      <QrGeneratorClient />
    </ToolLayout>
  );
}