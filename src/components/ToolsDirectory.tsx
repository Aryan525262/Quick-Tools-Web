"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { tools, type ToolCategory } from "@/lib/tools-registry";

const categories = ["All", "Developer", "PDF", "Image", "Productivity"] as const;
type CategoryFilter = (typeof categories)[number];

export default function ToolsDirectory() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("All");

  const filteredTools = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return tools.filter((tool) => {
      const matchesCategory = category === "All" || tool.category === (category as ToolCategory);
      const searchableText = [tool.name, tool.description, tool.category, ...tool.keywords].join(" ").toLowerCase();
      return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery));
    });
  }, [query, category]);

  return (
    <section id="tools" className="tools-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">THE TOOLBOX</p>
          <h2>Find the right tool. <span>Get on with your work.</span></h2>
          <p className="section-description">Simple utilities for everyday developer and productivity tasks.</p>
        </div>
        <span className="tool-count">{tools.length} tools planned</span>
      </div>

      <div className="directory-controls">
        <label className="search-box">
          <span aria-hidden="true">⌕</span>
          <span className="sr-only">Search tools</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tools, e.g. JSON, PDF, JWT..." />
          {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search">×</button>}
        </label>
        <div className="category-filters" aria-label="Filter tools by category">
          {categories.map((item) => (
            <button key={item} type="button" className={category === item ? "filter-chip active" : "filter-chip"} onClick={() => setCategory(item)}>
              {item}
            </button>
          ))}
        </div>
      </div>

      {filteredTools.length > 0 ? (
        <div className="tool-grid">
          {filteredTools.map((tool) => {
            const content = (
              <>
                <div className="tool-card-top">
                  <span className="tool-icon">{tool.icon}</span>
                  <span className={tool.status === "available" ? "status-pill available" : "status-pill"}>{tool.status === "available" ? "Available" : "Coming soon"}</span>
                </div>
                <h3>{tool.name}</h3>
                <p>{tool.description}</p>
                <div className="tool-card-bottom"><span>{tool.category}</span><span aria-hidden="true">↗</span></div>
              </>
            );
            return tool.status === "available" ? (
              <Link className="tool-card" href={`/tools/${tool.slug}`} key={tool.slug}>{content}</Link>
            ) : (
              <article className="tool-card coming-soon-card" key={tool.slug}>{content}</article>
            );
          })}
        </div>
      ) : (
        <div className="empty-state"><strong>No matching tools found.</strong><span>Try another keyword or category.</span></div>
      )}
    </section>
  );
}
