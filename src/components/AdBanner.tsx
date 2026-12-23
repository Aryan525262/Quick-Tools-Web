"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ADSENSE_CLIENT_ID } from "@/lib/ads";

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

type AdFormat = "auto" | "horizontal" | "rectangle" | "fluid" | "autorelaxed";

interface AdBannerProps {
  dataAdSlot?: string;
  dataAdFormat?: AdFormat;
  minHeight?: string;
  placement?: string;
  className?: string;
}

export default function AdBanner({
  dataAdSlot = "",
  dataAdFormat = "auto",
  minHeight = "min-h-[100px]",
  placement = "Advertisement",
  className = "",
}: AdBannerProps) {
  const pathname = usePathname();
  const insRef = useRef<HTMLElement>(null);
  const requestedRef = useRef("");

  const requestKey = pathname + ":" + dataAdSlot;

  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!ADSENSE_CLIENT_ID || !dataAdSlot) return;

    const insElement = insRef.current;
    if (!insElement || requestedRef.current === requestKey) return;
    if (insElement.getAttribute("data-adsbygoogle-status") === "done") return;

    try {
      requestedRef.current = requestKey;
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
    } catch (error) {
      requestedRef.current = "";
      console.error("AdSense request could not be queued:", error);
    }
  }, [dataAdSlot, requestKey]);

  if (process.env.NODE_ENV !== "production") {
    return (
      <div
        className={\`my-5 flex w-full items-center justify-center rounded-xl border border-dashed border-indigo-300 bg-indigo-50/70 px-4 text-center text-xs font-medium text-indigo-700 \${minHeight} \${className}\`}
        aria-label={placement + " development preview"}
      >
        {placement} · Ad slot preview
      </div>
    );
  }

  if (!ADSENSE_CLIENT_ID || !dataAdSlot) return null;

  return (
    <div className={\`my-5 w-full overflow-hidden rounded-xl \${minHeight} \${className}\`}>
      <p className="mb-1 text-center text-[10px] font-medium uppercase tracking-wider text-slate-400">
        Advertisement
      </p>
      <ins
        key={requestKey}
        ref={insRef}
        className="adsbygoogle block w-full"
        style={{ display: "block", minHeight: "inherit" }}
        data-ad-client={ADSENSE_CLIENT_ID}
        data-ad-slot={dataAdSlot}
        data-ad-format={dataAdFormat}
        data-full-width-responsive="true"
        aria-label={placement}
      />
    </div>
  );
}
