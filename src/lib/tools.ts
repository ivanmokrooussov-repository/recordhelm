import raw from "../data/tools.json";
import { categories, categoryByName } from "./categories";
import type { Tool } from "./types";

export const byName = (a: Tool, b: Tool) => a.name.localeCompare(b.name, "en", { sensitivity: "base" });
export const tools: Tool[] = (raw as Tool[]).slice().sort(byName);
export const toolById = new Map(tools.map((t) => [t.id, t]));

export function requireTool(id: string): Tool {
  const t = toolById.get(id);
  if (!t) throw new Error(`No tool with id "${id}" in src/data/tools.json.`);
  return t;
}
export const toolsInCategory = (name: string) => tools.filter((t) => t.category === name);

// Build-time checks: stop the build instead of publishing a broken row.
const FREE = ["yes", "trial_only", "no", "unknown"];
const OSS = ["yes", "not_stated", "unknown"];
const AFF = ["yes", "referral-credit", "partner-only", "discontinued", "none_found", "unknown"];
const seen = new Set<string>();
for (const t of tools) {
  if (seen.has(t.id)) throw new Error(`Duplicate id ${t.id}`);
  seen.add(t.id);
  if (!categoryByName(t.category)) throw new Error(`${t.name}: category "${t.category}" is not in src/lib/categories.ts`);
  if (!FREE.includes(t.free_tier)) throw new Error(`${t.name}: free_tier "${t.free_tier}"`);
  if (!OSS.includes(t.open_source)) throw new Error(`${t.name}: open_source "${t.open_source}"`);
  if (!AFF.includes(t.affiliate_program)) throw new Error(`${t.name}: affiliate_program "${t.affiliate_program}"`);
  if (!t.official_url.startsWith("https://")) throw new Error(`${t.name}: official_url must be https`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(t.date_verified)) throw new Error(`${t.name}: date_verified`);
  if (!t.source_urls.length) throw new Error(`${t.name}: needs a source URL`);
}
for (const c of categories) if (!tools.some((t) => t.category === c.name)) throw new Error(`Empty category ${c.name}`);
