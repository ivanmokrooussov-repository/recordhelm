/**
 * Site settings the owner edits. Tool facts live in src/data/tools.json, not here.
 *
 * Affiliate links: once a program approves you, add your tracking URL under
 * affiliateLinks, keyed by the tool id from tools.json. Tools without a line keep
 * linking to their official site. Do not put tracking URLs in tools.json.
 */
export const siteName = "RecordHelm";
export const tagline = "Email & DNS tools, checked against the vendor's own pages";

/** Keep this in sync with `site` in astro.config.mjs. No trailing slash. */
export const siteUrl = "https://recordhelm.pages.dev";

export const contactUrl = "https://mokrooussov.gumroad.com";

/**
 * Tracking URLs (placeholders). Empty for now: every visit link goes to the vendor's
 * official URL. Example:
 *   postmark: "https://example.com/your-tracking-link",
 */
export const affiliateLinks: Record<string, string> = {
  glockapps: "https://glockapps.com?fpr=ivan-808e11",
  postmark: "https://www.postmarkapp.com?via=f3feb0",
  uptimerobot: "https://uptimerobot.com/?red=record",
};

export const affiliateDisclosure =
  "Some links may be affiliate links: if you sign up, RecordHelm may earn a commission at no extra cost to you. It never changes the order or the facts shown.";
