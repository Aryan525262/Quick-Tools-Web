export type ToolCategory = "Developer" | "PDF" | "Image" | "Productivity";
export type ToolStatus = "available" | "coming-soon";

export type ToolDefinition = {
  slug: string;
  name: string;
  description: string;
  category: ToolCategory;
  icon: string;
  keywords: string[];
  status: ToolStatus;
  featured?: boolean;
};

export const tools: ToolDefinition[] = [
  {
    slug: "json-formatter",
    name: "JSON Formatter",
    description: "Format, minify, and validate JSON directly in your browser.",
    category: "Developer",
    icon: "{ }",
    keywords: ["json", "format", "pretty print", "minify", "validate"],
    status: "available",
    featured: true,
  },
  {
    slug: "jwt-decoder",
    name: "JWT Decoder",
    description: "Decode JWT headers and payloads locally without sending tokens to a server.",
    category: "Developer",
    icon: "JWT",
    keywords: ["jwt", "token", "decode", "json web token"],
    status: "available",
    featured: true,
  },
  {
    slug: "token-counter",
    name: "Token Counter",
    description: "Estimate text tokens and review character and word counts.",
    category: "Developer",
    icon: "Aa",
    keywords: ["tokens", "llm", "ai", "words", "characters"],
    status: "coming-soon",
  },
  {
    slug: "json-to-typescript",
    name: "JSON to TypeScript",
    description: "Turn JSON examples into TypeScript interfaces and types.",
    category: "Developer",
    icon: "TS",
    keywords: ["json", "typescript", "interface", "types"],
    status: "coming-soon",
  },
  {
    slug: "api-explorer",
    name: "API Explorer",
    description: "Prepare and inspect HTTP requests while developing integrations.",
    category: "Developer",
    icon: "API",
    keywords: ["api", "http", "request", "rest", "endpoint"],
    status: "coming-soon",
  },
  {
    slug: "pdf-merger",
    name: "PDF Merger",
    description: "Combine multiple PDF documents into one file in your browser.",
    category: "PDF",
    icon: "PDF",
    keywords: ["pdf", "merge", "combine", "document"],
    status: "coming-soon",
  },
  {
    slug: "image-compressor",
    name: "Image Compressor",
    description: "Reduce image file sizes before sharing or publishing.",
    category: "Image",
    icon: "IMG",
    keywords: ["image", "compress", "jpg", "png", "webp"],
    status: "coming-soon",
  },
  {
    slug: "qr-generator",
    name: "QR Code Generator",
    description: "Create QR codes for links and other useful information.",
    category: "Productivity",
    icon: "QR",
    keywords: ["qr", "qrcode", "barcode", "link"],
    status: "coming-soon",
  },
];

export const availableTools = tools.filter((tool) => tool.status === "available");
