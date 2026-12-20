import type { Metadata } from "next";
import ToolLayout from "@/components/ToolLayout";
import ImageCompressorClient from "./ImageCompressorClient";

export const metadata: Metadata = {
  title: "Free Online Image Compressor & WebP Converter (Client-Side)",
  description:
    "Compress JPG, PNG, and WebP images to exact KB/MB sizes directly in your browser without losing quality or uploading files.",
};

export default function ImageCompressorPage() {
  return (
    <ToolLayout
      title="Image Compressor & WebP Converter"
      description="Shrink JPG, PNG, and WebP images to target file sizes or convert photos to next-gen WebP format—100% locally in your browser."
      adSlotId="0987654321"
      guideTitle="How to Compress Images Without Uploading to a Server"
      guideSteps={[
        "Adjust the target maximum file size slider (e.g., 50 KB for exam/application forms or 500 KB for web pages).",
        "Choose your preferred output format—WebP offers 25%–35% smaller file sizes than JPEG at equivalent visual quality.",
        "Select your image file. Compression runs inside a background Web Worker in your browser.",
        "Preview the size reduction percentage and click 'Download Compressed Image'.",
      ]}
      faqs={[
        {
          question: "How can I compress an image under 50 KB or 100 KB?",
          answer:
            "Slide the Target Max File Size control to 0.05 MB (50 KB) or 0.10 MB (100 KB) before or after selecting your image, and the compressor will automatically balance resolution and quality to fit under the limit.",
        },
        {
          question: "Are my personal photos safe?",
          answer:
            "Yes. Unlike traditional compressors that upload your photos to cloud servers, all resizing and encoding happen inside your browser's memory.",
        },
      ]}
    >
      <ImageCompressorClient />
    </ToolLayout>
  );
}