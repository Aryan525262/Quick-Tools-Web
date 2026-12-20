import type { Metadata } from "next";
import ToolLayout from "@/components/ToolLayout";
import JsonFormatterClient from "./JsonFormatterClient";

export const metadata: Metadata = {
  title: "Free Online JSON Formatter, Validator & Minifier (Client-Side)",
  description:
    "Format, beautify, validate, and minify JSON strings instantly inside your browser. 100% private with zero server uploads.",
};

export default function JsonFormatterPage() {
  return (
    <ToolLayout
      title="JSON Formatter & Validator"
      description="Beautify messy API responses, validate syntax errors in real time, or minify JSON payloads for production—processed 100% locally in your browser."
      adSlotId="1234567890"
      guideTitle="How to Format & Validate JSON Online"
      guideSteps={[
        "Paste your raw or minified JSON string into the left input editor (or click 'Load Sample').",
        "Your JSON is automatically parsed, validated, and pretty-printed on the right using 2-space or 4-space indentation.",
        "If there is a missing comma, unclosed bracket, or invalid quote, an exact error diagnostic highlights what failed.",
        "Click 'Minify' to strip whitespace for compact API payloads, or 'Copy JSON' to copy the clean output.",
      ]}
      faqs={[
        {
          question: "Is my JSON data uploaded to any server?",
          answer:
            "No. This tool uses your browser's native JavaScript JSON engine. Sensitive API keys, tokens, and payloads never leave your machine.",
        },
        {
          question: "Why does JSON validation fail on single quotes or trailing commas?",
          answer:
            "Strict RFC 8259 JSON syntax requires double quotes around all keys and string values, and prohibits trailing commas after the last element in objects or arrays.",
        },
      ]}
    >
      <JsonFormatterClient />
    </ToolLayout>
  );
}