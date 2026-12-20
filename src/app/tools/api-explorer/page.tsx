import type { Metadata } from "next";
import ToolLayout from "@/components/ToolLayout";
import ApiExplorerClient from "./ApiExplorerClient";

export const metadata: Metadata = {
  title: "Interactive API Response Explorer & Field Recommender",
  description:
    "Test any REST API endpoint with your API key in the browser, inspect nested JSON responses, and discover which fields fit your UI, database, or analytics needs.",
};

export default function ApiExplorerPage() {
  return (
    <ToolLayout
      title="API Response Explorer & Field Guide"
      description="Run live API requests locally in your browser (or paste JSON responses) to flatten nested payloads and instantly see which fields work best for your frontend UI, database keys, or analytics."
      adSlotId="7788990011"
      guideTitle="How to Inspect & Pick the Right Fields from an API"
      guideSteps={[
        "Enter your REST API endpoint URL and select the authentication method (Bearer Token, x-api-key header, or query parameter).",
        "Click 'Run Request'. Your browser sends the request directly without storing your API key on any server.",
        "Use the requirement filter buttons (UI / Frontend Cards, Database & Keys, Analytics & Metrics) to isolate the exact fields you need.",
        "Click the copy icon next to any field path (e.g., data.metrics.total_projects) to paste directly into your React or Node.js code.",
      ]}
      faqs={[
        {
          question: "Is my API key saved or sent to your backend?",
          answer:
            "No. Requests run directly from your browser via fetch() into memory. Your key is cleared as soon as you refresh or close the tab.",
        },
        {
          question: "What if the API returns a CORS error?",
          answer:
            "Some APIs block browser-origin requests for security. Copy the response from Postman or cURL and switch to the 'Paste JSON Response' tab to analyze the fields and paths offline.",
        },
      ]}
    >
      <ApiExplorerClient />
    </ToolLayout>
  );
}