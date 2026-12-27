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
export const siteUrl = "https://record.helmhubtools.com";

export const contactUrl = "https://mokrooussov.gumroad.com";

/**
 * Other sites in this family. Not affiliate links.
 * The wording is taken from each site's live homepage title or description,
 * read on December 19, 2026. RecordHelm does not link to itself here.
 */
export const familySites: { href: string; label: string }[] = [
  { href: "https://helmhubtools.com", label: "Helm Hub, free tools, directories and guides in one place" },
  { href: "https://data.helmhubtools.com", label: "DataHelm, free data tools in the browser and a directory of scraping, proxy, and pipeline products" },
  { href: "https://utility.helmhubtools.com", label: "UtilityHelm, free tools that run in the browser" },
  { href: "https://status.helmhubtools.com", label: "StatusHelm, free website-health checks and a directory of uptime, status-page, and hosting services" },
  { href: "https://index.helmhubtools.com", label: "IndexHelm, a directory of open-source and commercial AI software" },
  { href: "https://async.helmhubtools.com", label: "PrivateAsync, a privacy-first directory of software for teams" },
  { href: "https://ai.helmhubtools.com", label: "AI Model & Tool Review Hub, practical AI model comparisons" },
];

export const helmHubUrl = "https://helmhubtools.com";

/**
 * Identity links that already appear on this site.
 * The live homepage and About page do not link a social account, a GitHub
 * profile, or a directory listing for RecordHelm. The publisher page below
 * is the contact link already used on About. Do not add a profile that is
 * not linked from this repo or from the live site.
 */
export const sameAsLinks = [contactUrl] as const;

export const alternateNames = ["Record Helm", "record.helmhubtools.com", "RecordHelm email and DNS tools"] as const;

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
