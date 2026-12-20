import type { Metadata } from "next";
import ToolLayout from "@/components/ToolLayout";
import PdfMergerClient from "./PdfMergerClient";

export const metadata: Metadata = {
  title: "Free Online PDF Merger — Combine PDFs Offline in Browser",
  description:
    "Merge multiple PDF files into one document directly in your browser. Zero file uploads, no watermarks, and no page limits.",
};

export default function PdfMergerPage() {
  return (
    <ToolLayout
      title="Client-Side PDF Merger"
      description="Combine multiple PDF files into a single organized document directly in your browser—with zero server uploads, no watermarks, and complete document privacy."
      adSlotId="3344556677"
      guideTitle="How to Merge PDF Files Privately"
      guideSteps={[
        "Click the upload area and select two or more PDF documents from your computer or phone.",
        "Use the Up and Down arrows next to each file to arrange the exact page sequence you want.",
        "Click 'Merge PDFs & Download' to combine all pages locally in memory and save your new PDF instantly.",
      ]}
      faqs={[
        {
          question: "Are my sensitive PDFs uploaded to a server?",
          answer:
            "No. Using WebAssembly/JavaScript PDF assembly, your bank statements, resumes, and ID documents stay strictly inside your browser's local memory.",
        },
        {
          question: "Is there any limit on file size or watermarks?",
          answer:
            "There are no artificial file limits or watermarks. Merging speed depends only on your device's available RAM.",
        },
      ]}
    >
      <PdfMergerClient />
    </ToolLayout>
  );
}