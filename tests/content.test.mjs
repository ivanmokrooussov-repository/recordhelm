import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";

const root = new URL("..", import.meta.url);

function read(path) {
  return readFileSync(new URL(path, root), "utf8");
}

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, out);
    else if (name.endsWith(".html")) out.push(path);
  }
  return out;
}

function jsonLdBlocks(html) {
  const blocks = [];
  const re = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  let match;
  while ((match = re.exec(html))) blocks.push(JSON.parse(match[1]));
  return blocks;
}

describe("preserved tracking, privacy wording, and affiliates", () => {
  it("keeps the analytics beacon, Search Console tag, and privacy wording", () => {
    const layout = read("src/layouts/Base.astro");
    const privacy = read("src/pages/privacy.astro");
    const footer = read("src/components/Footer.astro");
    assert.match(layout, /google-site-verification" content="PF9Xh4hE-6ic0xql30uQrj_NSd4Xw17VSC448TwlFn8"/);
    assert.match(layout, /static\.cloudflareinsights\.com\/beacon\.min\.js/);
    assert.match(layout, /9d1828c92dab4158aaeccb3dffdf2748/);
    assert.match(privacy, /This site uses Cloudflare Web Analytics, which sets no cookies and does not track you across sites/);
    assert.match(footer, /This site uses Cloudflare Web Analytics, which sets no cookies and does not track you across sites/);
  });

  it("keeps the approved affiliate tracking URLs", () => {
    const config = read("src/config.ts");
    assert.match(config, /glockapps: "https:\/\/glockapps\.com\?fpr=ivan-808e11"/);
    assert.match(config, /postmark: "https:\/\/www\.postmarkapp\.com\?via=f3feb0"/);
    assert.match(config, /uptimerobot: "https:\/\/uptimerobot\.com\/\?red=record"/);
  });
});

describe("brand and family links", () => {
  it("states the counts from the dataset and does not name a person", () => {
    const tools = JSON.parse(read("src/data/tools.json"));
    const categories = (read("src/lib/categories.ts").match(/slug: "/g) ?? []).length;
    const brand = read("src/lib/brand.ts");
    assert.match(brand, /RecordHelm is a free website that/);
    assert.match(brand, /not the Kubernetes package manager named Helm/);
    assert.match(brand, /part of the /);
    assert.equal(brand.includes("Ivan"), false);
    assert.equal(tools.length, 60);
    assert.equal(categories, 10);
    const built = read("dist/index.html");
    assert.match(built, new RegExp(`It lists ${tools.length} tools in ${categories} categories`));
    assert.match(built, /RecordHelm – email and DNS tools \(record\.helmhubtools\.com\)/);
    assert.equal(built.includes("Ivan"), false);
  });

  it("links every sibling site with the full AI Model & Tool Review Hub name", () => {
    const footer = read("src/components/Footer.astro");
    const about = read("src/pages/about.astro");
    const config = read("src/config.ts");
    for (const host of [
      "helmhubtools.com",
      "data.helmhubtools.com",
      "utility.helmhubtools.com",
      "status.helmhubtools.com",
      "index.helmhubtools.com",
      "async.helmhubtools.com",
      "ai.helmhubtools.com",
    ]) {
      assert.match(config, new RegExp(host.replace(".", "\\.")));
      assert.match(footer, /familySites/);
      assert.match(about, /familySites/);
    }
    assert.match(config, /AI Model & Tool Review Hub, practical AI model comparisons/);
    const home = read("dist/index.html");
    for (const host of [
      "https://helmhubtools.com",
      "https://data.helmhubtools.com",
      "https://utility.helmhubtools.com",
      "https://status.helmhubtools.com",
      "https://index.helmhubtools.com",
      "https://async.helmhubtools.com",
      "https://ai.helmhubtools.com",
    ]) {
      assert.ok(home.includes(host), host);
    }
    assert.match(home, /AI Model &amp; Tool Review Hub, practical AI model comparisons/);
  });
});

describe("citation pages and JSON-LD", () => {
  it("parses Organization and WebSite JSON-LD with alternateName and sameAs", () => {
    const home = jsonLdBlocks(read("dist/index.html"));
    const about = jsonLdBlocks(read("dist/about/index.html"));
    for (const blocks of [home, about]) {
      const graph = blocks.find((block) => Array.isArray(block["@graph"]));
      assert.ok(graph, "missing @graph");
      const nodes = graph["@graph"];
      assert.equal(nodes.length, 2);
      const types = nodes.map((node) => node["@type"]).sort();
      assert.deepEqual(types, ["Organization", "WebSite"]);
      for (const node of nodes) {
        assert.equal(node["@context"] === undefined || graph["@context"] === "https://schema.org", true);
        assert.ok(node.alternateName.includes("record.helmhubtools.com"));
        assert.deepEqual(node.sameAs, ["https://mokrooussov.gumroad.com"]);
        assert.equal(node.url, "https://record.helmhubtools.com/");
      }
      assert.equal(graph["@context"], "https://schema.org");
    }
    const encoded = JSON.stringify(home);
    for (const banned of ["x.com", "twitter.com", "linkedin.com", "alternativeto.net", "facebook.com"]) {
      assert.equal(encoded.includes(banned), false, banned);
    }
  });

  it("publishes best, alternatives, and versus pages with a December 2026 table", () => {
    const pages = [
      ["dist/guides/best-free-dmarc-checker/index.html", "Best free DMARC checker"],
      ["dist/guides/alternatives-to-mxtoolbox-dmarc/index.html", "Alternatives to the MxToolbox DMARC checker"],
      ["dist/guides/cloudflare-email-routing-vs-improvmx/index.html", "Cloudflare Email Routing vs ImprovMX"],
    ];
    for (const [path, heading] of pages) {
      const html = read(path);
      assert.match(html, new RegExp(`<h1>${heading}</h1>`));
      assert.match(html, /<caption>Checked December 2026<\/caption>/);
      assert.match(html, /Official pages read December 19, 2026/);
      assert.match(html, /class="verdict"/);
      const blocks = jsonLdBlocks(html);
      for (const block of blocks) JSON.parse(JSON.stringify(block));
      const article = blocks.find((block) => block["@type"] === "Article");
      assert.equal(article.headline, heading);
      assert.equal(article.dateModified, "2026-12-19");
      assert.ok(article.description.length > 40);
    }
  });

  it("parses every JSON-LD block in the built site", () => {
    const files = walk(new URL("dist/", root).pathname);
    assert.ok(files.length > 10);
    let blocks = 0;
    for (const file of files) {
      const html = readFileSync(file, "utf8");
      const parsed = jsonLdBlocks(html);
      blocks += parsed.length;
      for (const block of parsed) {
        assert.equal(typeof block, "object");
        assert.ok(block["@context"] === "https://schema.org" || Array.isArray(block["@graph"]));
      }
    }
    assert.ok(blocks > files.length);
  });
});
