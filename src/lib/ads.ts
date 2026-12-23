/**
 * Public AdSense configuration.
 *
 * Ads stay disabled until a real Publisher ID and the relevant ad-unit slot IDs
 * are configured in the deployment environment.
 */
export const ADSENSE_CLIENT_ID =
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID ?? "";

export const AD_SLOTS = {
  homeTop: process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME_TOP ?? "",
  homeFeed: process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME_FEED ?? "",
  homeMultiplex: process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME_MULTIPLEX ?? "",
  toolTop: process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOOL_TOP ?? "",
  toolBottom: process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOOL_BOTTOM ?? "",
  toolGuide: process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOOL_GUIDE ?? "",
  toolSidebar: process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOOL_SIDEBAR ?? "",
  toolMultiplex: process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOOL_MULTIPLEX ?? "",
} as const;

export const isAdSenseScriptEnabled =
  process.env.NODE_ENV === "production" && Boolean(ADSENSE_CLIENT_ID);
