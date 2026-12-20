export type ToolCategory = "Developer" | "Files & Media" | "AI & Text";
export type ProcessingMode = "client" | "proxy";

export interface ToolMetadata {
  slug: string;
  title: string;
  shortDescription: string;
  category: ToolCategory;
  badge?: string;
  keywords?: string[];
  relatedSlugs?: string[];
  processingMode?: ProcessingMode;
}

export const TOOLS_REGISTRY: ToolMetadata[] = [
  {
    slug: "json-formatter",
    title: "JSON Formatter & Validator",
    shortDescription:
      "Beautify, validate syntax errors, and minify raw JSON payloads locally in your browser.",
    category: "Developer",
    badge: "Popular",
    keywords: ["json", "beautify", "minify", "validate", "lint", "pretty print", "api"],
    relatedSlugs: ["api-explorer", "schema-generator", "jwt-decoder"],
    processingMode: "client",
  },
  {
    slug: "image-compressor",
    title: "Image Compressor & WebP Converter",
    shortDescription:
      "Compress JPG, PNG, and WebP images to exact KB/MB limits without uploading files.",
    category: "Files & Media",
    badge: "High Traffic",
    keywords: ["compress", "image", "jpg", "png", "webp", "resize", "kb", "mb", "photo"],
    relatedSlugs: ["pdf-merger", "qr-generator"],
    processingMode: "client",
  },
  {
    slug: "jwt-decoder",
    title: "JWT Token Decoder & Inspector",
    shortDescription:
      "Decode JSON Web Token headers, payloads, and expiration timestamps with zero server logs.",
    category: "Developer",
    keywords: ["jwt", "token", "bearer", "decode", "base64", "auth", "exp", "claims"],
    relatedSlugs: ["json-formatter", "api-explorer"],
    processingMode: "client",
  },
  {
    slug: "pdf-merger",
    title: "Client-Side PDF Merger",
    shortDescription:
      "Combine and reorder multiple PDF documents directly in your browser with complete privacy.",
    category: "Files & Media",
    badge: "Privacy-First",
    keywords: ["pdf", "merge", "combine", "join", "document", "offline", "pages"],
    relatedSlugs: ["image-compressor", "qr-generator"],
    processingMode: "client",
  },
  {
    slug: "token-counter",
    title: "LLM Token Counter & API Cost Estimator",
    shortDescription:
      "Count prompt tokens, words, and characters and estimate input costs across Gemini, GPT, and Claude.",
    category: "AI & Text",
    badge: "Trending",
    keywords: ["token", "llm", "ai", "prompt", "gemini", "gpt", "claude", "cost", "words"],
    relatedSlugs: ["json-formatter", "api-explorer"],
    processingMode: "client",
  },
  {
    slug: "qr-generator",
    title: "Custom QR Code Generator",
    shortDescription:
      "Create permanent, high-resolution static QR codes with custom colors and instant PNG export.",
    category: "Files & Media",
    keywords: ["qr", "qrcode", "barcode", "png", "link", "url", "scan", "static"],
    relatedSlugs: ["image-compressor", "schema-generator"],
    processingMode: "client",
  },
  {
    slug: "schema-generator",
    title: "FAQ Schema Markup (JSON-LD) Generator",
    shortDescription:
      "Generate valid Schema.org FAQPage JSON-LD structured data to boost Google rich search snippets.",
    category: "Developer",
    badge: "High CPC",
    keywords: ["schema", "json-ld", "seo", "faq", "structured data", "google", "rich snippet"],
    relatedSlugs: ["json-formatter", "api-explorer"],
    processingMode: "client",
  },
  {
    slug: "api-explorer",
    title: "API Response Explorer & Field Guide",
    shortDescription:
      "Run live API requests, visualize nested JSON responses, and discover the best fields for UI, database, or analytics.",
    category: "Developer",
    badge: "New",
    keywords: ["api", "rest", "fetch", "cors", "json", "explorer", "endpoint", "headers"],
    relatedSlugs: ["json-formatter", "jwt-decoder", "schema-generator"],
    processingMode: "proxy",
  },
];

export function getToolBySlug(slug: string): ToolMetadata | undefined {
  return TOOLS_REGISTRY.find((tool) => tool.slug === slug);
}

export function getRelatedTools(slug: string): ToolMetadata[] {
  const current = getToolBySlug(slug);
  if (!current?.relatedSlugs?.length) return [];
  return current.relatedSlugs
    .map((relatedSlug) => getToolBySlug(relatedSlug))
    .filter((tool): tool is ToolMetadata => Boolean(tool));
}