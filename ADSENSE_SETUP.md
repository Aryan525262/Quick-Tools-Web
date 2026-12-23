# Google AdSense setup for QuickTools.dev

The application includes reusable ad placements, but real ads remain hidden until you configure real AdSense IDs and your site is approved.

## 1. Configure the Publisher ID

Add the Publisher ID from your AdSense account to \`.env.local\`:

\`\`\`env
NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX
\`\`\`

Add the same variable in Vercel under Project → Settings → Environment Variables. Redeploy after changing environment variables.

## 2. Create ad units in AdSense

Create responsive display ad units for the placements you want to enable. Copy each unit's numeric slot ID into the corresponding variable:

\`\`\`env
NEXT_PUBLIC_ADSENSE_SLOT_HOME_TOP=
NEXT_PUBLIC_ADSENSE_SLOT_HOME_FEED=
NEXT_PUBLIC_ADSENSE_SLOT_HOME_MULTIPLEX=
NEXT_PUBLIC_ADSENSE_SLOT_TOOL_TOP=
NEXT_PUBLIC_ADSENSE_SLOT_TOOL_BOTTOM=
NEXT_PUBLIC_ADSENSE_SLOT_TOOL_GUIDE=
NEXT_PUBLIC_ADSENSE_SLOT_TOOL_SIDEBAR=
NEXT_PUBLIC_ADSENSE_SLOT_TOOL_MULTIPLEX=
\`\`\`

Leave a variable empty to keep that placement disabled. Do not use example or invented slot IDs.

The homepage feed placement is a responsive display ad positioned between tool cards. If you want a true AdSense In-feed unit, create that specific format in AdSense and use its generated layout attributes rather than reusing a display-unit slot.

The Multiplex placements expect an AdSense Multiplex ad unit. Do not assign a normal display slot to a Multiplex placement.

## 3. Verify the site and ads.txt

- Complete the AdSense site review and wait for approval before expecting ads to serve.
- Add the exact seller record supplied by AdSense to \`public/ads.txt\`. Do not copy a sample publisher ID or use a placeholder record.
- Confirm that your production domain, not just a preview deployment, is registered in AdSense.
- Review Google's consent requirements for visitors in applicable regions and configure a certified consent management platform where required.

## 4. Placement behavior

- One AdSense script is loaded from the root layout.
- Ad units are rendered only in production and only when both the Publisher ID and that placement's slot ID are configured.
- Development shows labelled placeholders, not live ad requests.
- Mobile navigation is a slide-in drawer; it is not an advertising overlay.
- No mobile anchor or vignette format is enabled by this implementation. Enable Auto Ads formats separately in AdSense only after reviewing the user experience.

## 5. Important

Never click your own ads or encourage visitors to click ads. Do not place ads so close to tool buttons, download controls, or navigation links that accidental clicks are likely. Keep the tool itself usable even when an ad is blocked or no ad inventory is available.
