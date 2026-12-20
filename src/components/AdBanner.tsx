"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

interface AdBannerProps {
  dataAdSlot: string;
  dataAdFormat?: "auto" | "horizontal" | "rectangle";
  minHeight?: string;
}

export default function AdBanner({
  dataAdSlot,
  dataAdFormat = "auto",
  minHeight = "min-h-[100px]",
}: AdBannerProps) {
  const pathname = usePathname();
  const insRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    // Skip AdSense requests on localhost during development
    if (process.env.NODE_ENV !== "production") return;

    const insElement = insRef.current;
    if (!insElement) return;

    // Prevent double-pushing on the same <ins> tag (React Strict Mode / HMR)
    if (insElement.getAttribute("data-adsbygoogle-status") === "done") return;

    try {
      // @ts-expect-error adsbygoogle global
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (err) {
      console.error("AdSense error:", err);
    }
  }, [pathname]);

  // Show a clean placeholder box while developing locally
  if (process.env.NODE_ENV !== "production") {
    return (
      <div
        className={`my-6 flex w-full items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-100 text-xs font-medium text-slate-500 ${minHeight}`}
      >
        AdSense Slot Placeholder ({dataAdSlot}) — Hidden in Dev Mode
      </div>
    );
  }

  const adClientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

  // Inside your production return block:
  if (!adClientId) return null;
  return (
    <div
      key={pathname}
      className={`my-6 flex w-full items-center justify-center overflow-hidden rounded-lg border border-dashed border-slate-200 bg-slate-100/60 ${minHeight}`}
    >
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{ display: "block", width: "100%" }}
        data-ad-client={adClientId}
        data-ad-slot={dataAdSlot}
        data-ad-format={dataAdFormat}
        data-full-width-responsive="true"
      />
    </div>
  );
}