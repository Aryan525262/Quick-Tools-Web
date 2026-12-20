import type { Metadata } from "next";
import ToolLayout from "@/components/ToolLayout";
import ApiExplorerClient from "./ApiExplorerClient";

export const metadata: Metadata = {
  title: "Interactive API Response Explorer & Field Recommender",
  description:
    "Test REST API endpoints through a restricted server-side proxy, inspect JSON responses, and discover which fields fit your UI, database, or analytics needs.",
};

export default function ApiExplorerPage() {
  return (
    <ToolLayout
      title="API Response Explorer & Field Guide"
      description="Run live API requests through QuickTools.dev's restricted server-side proxy (or paste JSON responses) to flatten nested payloads and see which fields work best for your frontend UI, database keys, or analytics."
      adSlotId="7788990011"
      guideTitle="How to Inspect & Pick the Right Fields from an API"
      guideSteps={[
        "Enter a public REST API endpoint URL and select the authentication method (Bearer Token, x-api-key header, or query parameter).",
        "Click 'Run Request'. The endpoint URL and authentication details are sent through QuickTools.dev's server-side proxy to the API you choose.",
        "Use the requirement filter buttons (UI / Frontend Cards, Database & Keys, Analytics & Metrics) to isolate the exact fields you need.",
        "Click the copy icon next to any field path (e.g., data.metrics.total_projects) to paste directly into your React or Node.js code.",
      ]}
      faqs={[
        {
          question: "Does my API key go to QuickTools.dev's server?",
          answer:
            "Yes. Live requests pass through our server-side proxy, which forwards the credentials you provide to the destination API. We do not intentionally store API credentials, but our hosting infrastructure processes the request. Only use credentials with endpoints you trust.",
        },
        {
          question: "Which destinations can the proxy access?",
          answer:
            "The proxy accepts public HTTP and HTTPS endpoints on standard ports. It blocks private and reserved IP addresses, revalidates redirects, and applies request and response limits. Some APIs may still block requests or require additional headers that this tool does not support.",
        },
        {
          question: "Can I analyze JSON without sending it to the proxy?",
          answer:
            "Yes. Switch to 'Paste JSON Response' to analyze a response directly in your browser without making a live API request.",
        },
      ]}
    >
      <ApiExplorerClient />
    </ToolLayout>
  );
}
