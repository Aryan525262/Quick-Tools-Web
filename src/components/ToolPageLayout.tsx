import Link from "next/link";
import type { ReactNode } from "react";

type ToolPageLayoutProps = {
  category: string;
  title: string;
  description: string;
  children: ReactNode;
  privacyNote?: string;
};

export default function ToolPageLayout({ category, title, description, children, privacyNote }: ToolPageLayoutProps) {
  return (
    <main className="tool-page site-container">
      <div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><Link href="/#tools">Tools</Link><span>/</span><span>{title}</span></div>
      <div className="tool-page-heading">
        <p className="eyebrow">{category.toUpperCase()} TOOL</p>
        <h1>{title}</h1>
        <p>{description}</p>
        {privacyNote && <div className="privacy-note"><span aria-hidden="true">◎</span>{privacyNote}</div>}
      </div>
      <div className="tool-workspace">{children}</div>
      <div className="tool-help">
        <h2>About this tool</h2>
        <p>{description} QuickTools.dev is designed to make everyday tasks simpler, with no account or subscription required.</p>
      </div>
    </main>
  );
}
