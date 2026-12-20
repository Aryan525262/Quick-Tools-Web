import type { Metadata } from "next";
import ToolLayout from "@/components/ToolLayout";
import SchemaGeneratorClient from "./SchemaGeneratorClient";

export const metadata: Metadata = {
  title: "Free FAQ Schema Markup (JSON-LD) Generator for Google SEO",
  description:
    "Generate valid Schema.org FAQPage JSON-LD structured data for your website or blog in seconds. Boost search visibility with zero coding.",
};

export default function SchemaGeneratorPage() {
  return (
    <ToolLayout
      title="FAQ Schema Markup (JSON-LD) Generator"
      description="Create valid Google-recommended JSON-LD structured data for your web pages to qualify for rich search snippets—generated instantly in your browser."
      adSlotId="6677889900"
      guideTitle="How to Add JSON-LD Schema Markup to Your Website"
      guideSteps={[
        "Add your page's frequently asked questions and clear, factual answers into the builder on the left.",
        "Copy the generated <script type=\"application/ld+json\"> snippet from the right panel.",
        "Paste the script inside the <head> or <body> tag of your HTML page, WordPress custom HTML block, or Next.js component.",
        "Validate the live URL using Google's Rich Results Test tool.",
      ]}
      faqs={[
        {
          question: "Why does Google prefer JSON-LD over Microdata?",
          answer:
            "JSON-LD is decoupled from your visible HTML layout, making it easier for search engine crawlers to parse without breaking your page styling.",
        },
        {
          question: "Must the FAQ questions also be visible on the page?",
          answer:
            "Yes. Google's structured data guidelines require all questions and answers marked up in FAQPage JSON-LD to be visible to human visitors on the same page.",
        },
      ]}
    >
      <SchemaGeneratorClient />
    </ToolLayout>
  );
}