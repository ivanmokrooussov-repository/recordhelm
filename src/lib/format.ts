export const FREE_LABEL: Record<string, string> = {
  yes: "Free plan", trial_only: "Trial only", no: "Paid", unknown: "Unknown",
};
export const OSS_LABEL: Record<string, string> = { yes: "Open source", not_stated: "Not stated", unknown: "Unknown" };
export const AFF_LABEL: Record<string, string> = {
  yes: "Public program", "referral-credit": "Account credit only", "partner-only": "Partners/MSPs only",
  discontinued: "Discontinued", none_found: "None found", unknown: "Unknown",
};
export const FREE_MEANS: [string, string][] = [
  ["Free plan", "A free plan or free tool is shown on the vendor's own page. Limits apply; see the pricing note."],
  ["Trial only", "Only a time-limited trial or one-off free credits were found."],
  ["Paid", "No free plan was found (registrars: you always pay per domain)."],
  ["Unknown", "The pages checked did not say. We do not guess."],
];
export function sourceLabel(url: string): string {
  try {
    const u = new URL(url);
    const p = u.pathname === "/" ? "" : u.pathname.replace(/\/$/, "");
    return `${u.host.replace(/^www\./, "")}${p}`;
  } catch { return url; }
}
export const host = (url: string) => { try { return new URL(url).host.replace(/^www\./, ""); } catch { return url; } };
