import { affiliateLinks } from "../config";
import type { Tool } from "./types";
export function visitLink(t: Tool): { href: string; affiliate: boolean } {
  const tracking = affiliateLinks[t.id]?.trim();
  return tracking ? { href: tracking, affiliate: true } : { href: t.official_url, affiliate: false };
}
export const relFor = (affiliate: boolean) => (affiliate ? "sponsored noopener" : "noopener");
export const anyAffiliate = (list: Tool[]) => list.some((t) => Boolean(affiliateLinks[t.id]?.trim()));
