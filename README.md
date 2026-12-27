# RecordHelm

RecordHelm is a static directory of 60 email and DNS tools, grouped into categories, plus how-to guides (SPF, DKIM, DMARC and similar). After you build it, the site is a folder of plain files. There is no server to run and no accounts. The site loads Cloudflare Web Analytics, which sets no cookies and does not track you across sites.

The facts live in one file: `src/data/tools.json`. The pages are generated from that file. If a fact was not found, the file says `unknown` and the site says unknown. It does not guess.

The site is live at [https://record.helmhubtools.com](https://record.helmhubtools.com). The Cloudflare Pages project is named `recordhelm`.

## Update a tool

1. Open `src/data/tools.json`.
2. Find the tool by its `id` (for example `postmark`).
3. Change the fields. Use `unknown` when you did not find the fact. Do not fill a gap from memory.
4. Set `date_verified` to the day you checked, as `YYYY-MM-DD`.
5. Put the pages you actually opened in `source_urls`.
6. Save, then build (see below).

What the values mean:

| Field | Allowed values |
| --- | --- |
| `free_tier` | `yes`, `trial_only`, `no`, `unknown` |
| `open_source` | `yes`, `not_stated`, `unknown` |
| `affiliate_program` | `yes`, `referral-credit`, `partner-only`, `discontinued`, `none_found`, `unknown` |

`free_tier` value `yes` means a free plan or free tool is shown on the vendor’s page. `trial_only` means only a time-limited trial or one-off free credits were found. `no` means no free plan was found. `unknown` means you did not find it.

`open_source` value `not_stated` means the pages you checked did not say the tool is open source. It does not mean the code is closed. `unknown` means you did not find it.

`affiliate_program` records whether the vendor publishes an affiliate or referral program. `referral-credit` means account credit only. `partner-only` means partners or MSPs only. `discontinued` means the program has stopped. `none_found` means no program was found on the pages checked. `unknown` means you did not find it.

`affiliate_url` in this file is the vendor’s own program page, when you found one. It is **not** the tracking link for this site. Leave it empty when there is no such page. Do not put a tracking URL in `tools.json`.

`pricing_model` is the wording from the vendor’s page about how they charge. Use `unknown` when you did not find it. Do not rewrite it into a price the page did not show.

To add a tool, copy an existing block, give it a new `id` (lowercase letters, numbers, hyphens), and use a category name that already exists. The build stops if the category is new. To add a category, add it in `src/lib/categories.ts` as well, with the same name.

To remove a tool, delete its block. If a guide names that `id`, remove it from `src/lib/guides.ts` too. The build tells you which guide still names it.

The wording on the site (“Free plan”, “Open source”, and so on) comes from these values. You do not edit that wording for each tool.

## Add an affiliate URL

Once a program approves you, the tracking URL goes only in `affiliateLinks`. Leave that object empty until then.

1. Open `src/config.ts`.
2. Under `affiliateLinks`, add a line with the tool id and your tracking URL:

```ts
export const affiliateLinks: Record<string, string> = {
  postmark: "https://example.com/your-tracking-link",
};
```

3. Build again.

The visit link for that tool then uses your URL, shows a small “affiliate” label, and sets `rel="sponsored noopener"`. Tools without a line keep the official URL. Alphabetical order does not change. The footer disclosure is already on every page. A tool’s own page repeats the disclosure above the visit link. A guide repeats it above the tool table when that table includes one of these links.

Leave `affiliateLinks` empty if you have no tracking URL yet.

## The folders

- `src/pages` — the pages a visitor opens: the home page, the directory, each category, each tool, the guides, and the short pages (about, methodology, privacy, affiliate disclosure).
- `src/components` — pieces those pages share, such as the header, the footer, the tool table, and the visit link.
- `src/lib` — the lists and rules behind the pages: category names, the guide text, how a value is labelled, and which address a visit link uses.
- `src/data` — the facts. `tools.json` is the only file here.
- `src/config.ts` — settings you edit by hand: the site name, the public address, the contact link, and `affiliateLinks`.
- `public` — files copied into the finished site unchanged: the icon, the image used when a page is shared, `robots.txt`, and the extra response headers.

Two more folders sit next to those. `src/layouts` is the frame around every page (the title, and the header and footer). `src/styles` is how the site looks.

## Build

You need Node.js 22.

```bash
npm install
npm run build
```

The finished site is the `dist` folder. Open it locally with:

```bash
npm run preview
```

`npm run dev` is only for editing on your own computer.

## Cloudflare Pages

The site is live at [https://record.helmhubtools.com](https://record.helmhubtools.com). Cloudflare Pages project `recordhelm` is deployed by **Direct Upload** of the `dist` folder. Cloudflare does not build this site from GitHub. You build on your computer and upload the result.

1. Install Node.js 22.
2. In this folder, run `npm install`, then `npm run build`.
3. In the Cloudflare dashboard, open the Pages project `recordhelm`.
4. Upload the **contents** of the `dist` folder (Direct Upload).
5. Leave environment variables empty. The site does not use any.
6. Cloudflare Web Analytics is already in the site layout. Leave that snippet in place. It sets no cookies and does not track visitors across sites. Do not add a second analytics snippet.

There is no build command and no output-directory setting on Cloudflare’s side when you use Direct Upload. The output directory matters only on your computer: it is `dist`.

If you later connect the Git repository instead of uploading by hand, the settings are:

- Build command: `npm run build`
- Build output directory: `dist`
- Node.js version: 22 (also recorded in `.node-version`)

The public address is set in two places. If you use a different domain, change both, then build and upload again:

- `site` in `astro.config.mjs`
- `siteUrl` in `src/config.ts`

Contact already points at `https://mokrooussov.gumroad.com`. Change `contactUrl` in `src/config.ts` if that address changes.

Category names and introductions are in `src/lib/categories.ts`. The guides are in `src/lib/guides.ts`.
