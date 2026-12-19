import { citationGuides } from "./citations";
import { tools, toolsInCategory, requireTool } from "./tools";
import type { Tool } from "./types";

export interface Section { h: string; p?: string[]; ol?: string[]; ul?: string[]; code?: string }
export interface CompareCell { label: string; href?: string }
export interface Guide {
  slug: string; title: string; h1: string; description: string; lede: string;
  sections: Section[]; tableTitle: string; toolIds?: string[]; categories?: string[]; filter?: (t: Tool) => boolean;
  related: string[];
  /** Short answer shown above the body on citation pages. */
  verdict?: string;
  /** When the official pages for a citation table were read. */
  readOn?: string;
  compare?: { columns: string[]; rows: (string | CompareCell)[][] };
  sources?: { label: string; href: string }[];
}

export const guides: Guide[] = [
  {
    slug: "how-to-set-up-spf-dkim-dmarc",
    title: "How to set up SPF, DKIM and DMARC (plain-English steps) | RecordHelm",
    h1: "How to set up SPF, DKIM and DMARC",
    description: "A step-by-step order for adding SPF, DKIM and DMARC records to your domain, with the free tools that check each one.",
    lede: "Three DNS records tell receiving mail servers that a message using your domain really came from you. Set them up in this order and check each one before moving on.",
    sections: [
      { h: "What each record does", ul: [
        "SPF (a TXT record at your domain) lists the servers allowed to send mail for it.",
        "DKIM (a TXT or CNAME record under selector._domainkey) publishes a public key; your sending service signs each message with the matching private key.",
        "DMARC (a TXT record at _dmarc.yourdomain) tells receivers what to do when SPF or DKIM fails to line up with the From address, and where to send reports.",
      ] },
      { h: "Step 1: list everything that sends as your domain", p: [
        "Write down every service that sends mail with your address in the From line: your mailbox host, your newsletter tool, your shop or app's transactional email service, your help desk. Each one will give you its own SPF include and DKIM record in its setup docs.",
      ] },
      { h: "Step 2: publish one SPF record", p: [
        "A domain should have exactly one SPF record. Combine every sender into it, and end with ~all (soft fail) while you are testing.",
      ], code: "yourdomain.com.  TXT  \"v=spf1 include:_spf.example-host.com include:mail.example-sender.com ~all\"", ol: [
        "Keep it to one record; two SPF records is an error.",
        "SPF allows at most 10 DNS lookups. Every include: counts, so remove services you no longer use.",
      ] },
      { h: "Step 3: turn on DKIM for each sender", p: [
        "In each sending service, open its domain or authentication settings. It will show one or more records (often CNAMEs) to add at your DNS host. Add them exactly as shown, then press the service's verify button.",
      ] },
      { h: "Step 4: start DMARC in monitor mode", code: "_dmarc.yourdomain.com.  TXT  \"v=DMARC1; p=none; rua=mailto:reports@yourdomain.com\"", p: [
        "p=none changes nothing about delivery; it only asks receivers to send daily aggregate reports to the rua address. The reports are XML files, which is why most people send them to a DMARC report service (see the table below) instead of reading them by hand.",
      ] },
      { h: "Step 5: read reports, then tighten", ol: [
        "After a couple of weeks, check the reports for legitimate senders that fail. Fix their SPF or DKIM first.",
        "Move to p=quarantine (failing mail goes to spam), then to p=reject when you are confident nothing legitimate fails.",
        "Change SPF from ~all to -all only after DMARC shows clean results.",
      ] },
      { h: "Check your work", p: [
        "Use a lookup tool to confirm each record is published and parses, and send a test message to a spam-score checker. The tools below were all checked on their own pages on the date shown in each row.",
      ] },
    ],
    tableTitle: "Tools that check or monitor SPF, DKIM and DMARC",
    categories: ["SPF, DKIM & DMARC"], toolIds: ["mail-tester", "google-admin-dig"],
    related: ["dmarc-report-tools-compared", "registrar-vs-dns-host-vs-email-host", "dns-propagation-checkers"],
  },
  {
    slug: "best-free-managed-dns",
    title: "Free managed DNS hosting: which providers have a free plan | RecordHelm",
    h1: "Free managed DNS hosting, compared",
    description: "Managed DNS providers that show a free plan on their own pages, plus the paid ones to know about, with dated sources.",
    lede: "Your registrar usually gives you basic DNS, but you can host your zone anywhere. These are the managed DNS providers in our dataset, with the free ones first in mind.",
    sections: [
      { h: "When it is worth moving DNS", ul: [
        "You want an API to change records from scripts or other tools.",
        "You want DNSSEC, faster changes, or features like proxied records or scripting.",
        "Your registrar's DNS is slow to update or awkward to use.",
      ] },
      { h: "How to move without downtime", ol: [
        "Create the zone at the new provider and copy every record (A, AAAA, CNAME, MX, TXT, and any SRV). Many providers can import a zone file.",
        "Compare the records side by side, especially MX and the SPF/DKIM/DMARC TXT records.",
        "At your registrar, change the name servers to the ones the new provider gives you.",
        "Watch propagation with a free checker. Keep the old zone unchanged for a few days.",
        "If you use DNSSEC, turn it off at the registrar before the move and set it up again afterwards.",
      ] },
      { h: "Reading the table", p: [
        "“Free plan” means the vendor's own page shows one when we checked. Free plans have limits (number of zones, queries, or features); the pricing note says what we saw. Route 53 is included as the common paid reference point.",
      ] },
    ],
    tableTitle: "Managed DNS providers in the dataset",
    categories: ["Managed DNS"],
    related: ["registrar-vs-dns-host-vs-email-host", "dns-propagation-checkers", "domain-registrars-compared"],
  },
  {
    slug: "free-email-forwarding-custom-domain",
    title: "Free email forwarding for a custom domain | RecordHelm",
    h1: "Free email forwarding for your own domain",
    description: "How email forwarding for a custom domain works, its limits, and the services that show a free forwarding plan.",
    lede: "If you only need to receive mail at you@yourdomain and read it in an inbox you already have, forwarding is the cheapest option. Several services show a free plan.",
    sections: [
      { h: "How forwarding works", p: [
        "You point your domain's MX records at the forwarding service. It accepts mail for your domain and re-sends it to your existing inbox, such as Gmail or Outlook. Nothing is stored long term, and you do not get a new mailbox.",
      ] },
      { h: "The catch: replying from your domain", p: [
        "Forwarding handles incoming mail. To reply as you@yourdomain you also need an outgoing (SMTP) service and correct SPF and DKIM, or your replies may land in spam. Some forwarding services include outbound sending on paid plans. If you need real mailboxes, see custom-domain email hosting instead.",
      ] },
      { h: "Set-up checklist", ol: [
        "Add the service's MX records and remove old MX records.",
        "Add its SPF include to your single SPF record.",
        "Create the alias (for example hello@) and the destination inbox, then confirm the verification email.",
        "Send a test from a different account and check the spam folder.",
      ] },
    ],
    tableTitle: "Forwarding and low-cost custom-domain email",
    toolIds: ["cloudflare-email-routing", "improvmx", "forward-email", "purelymail", "migadu", "zoho-mail"],
    related: ["cloudflare-email-routing-vs-improvmx", "custom-domain-email-hosting-compared", "how-to-set-up-spf-dkim-dmarc"],
  },
  {
    slug: "custom-domain-email-hosting-compared",
    title: "Custom-domain email hosting compared | RecordHelm",
    h1: "Email hosting for your own domain, compared",
    description: "Mailbox hosts for you@yourdomain, from free small-team plans to per-user suites and usage-priced hosts.",
    lede: "Real mailboxes on your own domain come in three shapes: per-user office suites, budget hosts priced by usage, and privacy-focused providers that also accept custom domains.",
    sections: [
      { h: "Three pricing shapes", ul: [
        "Per user: Google Workspace and similar suites charge for each person. Simple, but it adds up for many addresses.",
        "By usage: hosts such as Migadu and Purelymail price by storage or volume, so many domains and aliases can share one plan.",
        "Free small plans: Zoho Mail shows a forever-free plan for a small number of users, with limits on features.",
      ] },
      { h: "Questions to ask before you choose", ol: [
        "Do you need a shared calendar and documents, or only email?",
        "How many addresses and domains do you need now, and in a year?",
        "Do you need IMAP access for desktop mail apps? Some free plans leave it out.",
        "Can you export your mail if you leave?",
      ] },
    ],
    tableTitle: "Custom-domain email hosting and privacy-focused providers",
    categories: ["Custom-domain email hosting", "Privacy-focused email"],
    related: ["free-email-forwarding-custom-domain", "how-to-set-up-spf-dkim-dmarc", "registrar-vs-dns-host-vs-email-host"],
  },
  {
    slug: "dmarc-report-tools-compared",
    title: "DMARC report and monitoring tools compared (free and paid) | RecordHelm",
    h1: "DMARC report tools, free and paid",
    description: "Where to send your DMARC rua reports: free digests, hosted dashboards and a self-hosted open-source option.",
    lede: "Once DMARC is on, receivers send you daily XML reports. A report tool turns them into a list of who is sending as your domain and whether they pass.",
    sections: [
      { h: "Pick by situation", ul: [
        "One small domain and you just want to know: a free weekly digest or a free personal plan.",
        "Several domains or a client list: a hosted platform with alerts and team access.",
        "You run your own servers and want the data in-house: the open-source parsedmarc tool.",
      ] },
      { h: "What to look for", ol: [
        "Clear grouping by sending source (so you can see your newsletter tool failing DKIM, for example).",
        "Alerts when a new source appears.",
        "How long reports are kept.",
        "Whether you can leave easily: you only change the rua address in your DMARC record.",
      ] },
    ],
    tableTitle: "DMARC and authentication tools in the dataset",
    categories: ["SPF, DKIM & DMARC"],
    related: ["best-free-dmarc-checker", "alternatives-to-mxtoolbox-dmarc", "how-to-set-up-spf-dkim-dmarc"],
  },
  {
    slug: "transactional-email-apis-compared",
    title: "Transactional email APIs compared: free plans and pricing models | RecordHelm",
    h1: "Transactional email APIs: free plans and pricing models",
    description: "SendGrid, Mailgun, Postmark, Amazon SES, Resend and others compared on free plan, pricing model and what the vendor states.",
    lede: "Apps send receipts, password resets and alerts through a transactional email service. Most charge by monthly volume; a few show a permanent free plan.",
    sections: [
      { h: "Things that matter more than price", ul: [
        "Separate streams for transactional and bulk mail, so a newsletter complaint does not slow down password resets.",
        "Logs and webhooks for bounces and complaints.",
        "Domain authentication: every service here asks you to add DKIM records, and you still need your own DMARC.",
        "Where the data is processed, if that matters to your customers.",
      ] },
      { h: "How to switch providers safely", ol: [
        "Add and verify your domain at the new provider while the old one still sends.",
        "Add the new DKIM records and SPF include alongside the old ones.",
        "Move a small share of mail first and watch bounces.",
        "Remove the old provider's records only after everything has moved.",
      ] },
    ],
    tableTitle: "Transactional email APIs in the dataset",
    categories: ["Transactional email APIs"],
    related: ["email-deliverability-test-tools", "how-to-set-up-spf-dkim-dmarc", "email-verification-and-warm-up"],
  },
  {
    slug: "dns-propagation-checkers",
    title: "Free DNS propagation and lookup tools | RecordHelm",
    h1: "Free DNS propagation and lookup tools",
    description: "Free web tools to check DNS records worldwide, debug DNSSEC and run a full domain health check.",
    lede: "After you change a record, resolvers around the world pick it up as their cached copy expires. These free tools show what different resolvers return right now.",
    sections: [
      { h: "Why changes seem slow", p: [
        "Every record has a TTL (time to live) in seconds. A resolver that cached the old answer can keep it until the TTL runs out. Lowering the TTL a day before a planned change makes the switch faster.",
      ] },
      { h: "Which tool for which question", ul: [
        "“Has my change reached everyone?” — a worldwide propagation checker.",
        "“What exactly does this name return?” — a dig-style lookup.",
        "“Why does DNSSEC fail?” — a visual DNSSEC analyzer.",
        "“Is my whole zone set up sensibly?” — a full health check that tests delegation and name servers.",
      ] },
    ],
    tableTitle: "Lookup, propagation and diagnostics tools",
    categories: ["DNS lookup & propagation"], toolIds: ["mxtoolbox"],
    related: ["best-free-managed-dns", "how-to-set-up-spf-dkim-dmarc", "registrar-vs-dns-host-vs-email-host"],
  },
  {
    slug: "domain-registrars-compared",
    title: "Domain registrars compared: privacy, pricing model, affiliate status | RecordHelm",
    h1: "Domain registrars compared",
    description: "Registrars in our dataset compared on what their pages state, plus how to judge renewal prices and transfers.",
    lede: "The first-year price is the headline; the renewal price is what you pay for years. Check renewals, WHOIS privacy and transfer rules before you buy.",
    sections: [
      { h: "A buyer's checklist", ol: [
        "Compare the renewal price, not only the first-year sale price.",
        "Check that WHOIS privacy is included where the domain ending allows it.",
        "Look for two-factor login and a registrar lock.",
        "Know the transfer rules: most domain endings lock a domain for 60 days after registration or a transfer.",
        "You can keep DNS elsewhere; the registrar only has to point to your name servers.",
      ] },
      { h: "About “at cost” pricing", p: [
        "Cloudflare Registrar states that it does not mark up domain prices. Check its own pages for which domain endings it supports and what it requires before you transfer.",
      ] },
    ],
    tableTitle: "Registrars in the dataset",
    categories: ["Domain registrars"],
    related: ["registrar-vs-dns-host-vs-email-host", "best-free-managed-dns", "free-email-forwarding-custom-domain"],
  },
  {
    slug: "email-deliverability-test-tools",
    title: "Email deliverability test tools: spam score, inbox placement, sandbox | RecordHelm",
    h1: "Email deliverability test tools",
    description: "Free and paid tools to test spam score, inbox placement and blocklists before you send to real people.",
    lede: "A test send catches broken authentication, blocklisted links and spammy content before your audience sees it. The tools here work in different ways.",
    sections: [
      { h: "Three kinds of test", ul: [
        "Spam-score check: send to a one-time address and get a report on authentication, content and blocklists.",
        "Inbox placement (seed list): send to many test inboxes at different providers and see where each copy landed.",
        "Sandbox: catch mail from your app in a fake inbox so nothing reaches real people during development.",
      ] },
      { h: "Before you test", ol: [
        "Make sure SPF, DKIM and DMARC are published (see our setup guide).",
        "Send the real message, from the real sending service, not a copy pasted into a webmail.",
        "Fix authentication failures first; content tweaks matter less.",
      ] },
    ],
    tableTitle: "Testing tools in the dataset",
    categories: ["Deliverability testing"], toolIds: ["mxtoolbox", "mailreach", "hetrixtools"],
    related: ["how-to-set-up-spf-dkim-dmarc", "email-verification-and-warm-up", "transactional-email-apis-compared"],
  },
  {
    slug: "email-verification-and-warm-up",
    title: "Email list verification and warm-up tools explained | RecordHelm",
    h1: "Email list verification and warm-up, explained",
    description: "What email verification and mailbox warm-up do, when you need them, and the services that offer them.",
    lede: "High bounce rates hurt your sender reputation. Verification removes bad addresses before you send; warm-up builds a sending history for a new mailbox or domain.",
    sections: [
      { h: "Verification: when it helps", ul: [
        "Before sending to an old list, or one collected offline.",
        "At signup, through an API, to catch typos such as gmial.com.",
        "It does not fix a list of people who never asked to hear from you. Permission matters more than any tool.",
      ] },
      { h: "Warm-up: what it is", p: [
        "Warm-up services send and receive small amounts of mail between mailboxes and engage with it, so a new mailbox builds up history gradually. They are mostly used for outreach mailboxes. Follow your mailbox provider's terms, and never use warm-up to send unsolicited bulk mail; anti-spam laws such as Canada's CASL and the US CAN-SPAM Act still apply.",
      ] },
    ],
    tableTitle: "Verification and warm-up tools in the dataset",
    categories: ["List verification & warm-up"],
    related: ["email-deliverability-test-tools", "transactional-email-apis-compared", "how-to-set-up-spf-dkim-dmarc"],
  },
  {
    slug: "registrar-vs-dns-host-vs-email-host",
    title: "Registrar vs DNS host vs email host: who does what | RecordHelm",
    h1: "Registrar, DNS host, email host: who does what",
    description: "A plain explainer of the three jobs behind every domain, and why they can be three different companies.",
    lede: "People often say “my domain is with X” and mean three different things. Separating them makes every change easier.",
    sections: [
      { h: "The three jobs", ol: [
        "The registrar rents you the domain name and stores which name servers it uses.",
        "The DNS host runs those name servers and answers questions such as “where is the website?” (A record) and “where does mail go?” (MX record).",
        "The email host stores your mailboxes, or forwards mail on. It only works because the DNS host's MX records point to it.",
      ] },
      { h: "Why it matters", ul: [
        "You can change email host by editing MX and TXT records, without moving the domain.",
        "You can move DNS by changing name servers at the registrar, without touching email (copy the records first).",
        "Transferring the domain to a new registrar does not have to change DNS or email at all.",
      ] },
      { h: "Monitoring the whole chain", p: [
        "An uptime monitor can alert you when your site stops answering. Some also watch DNS answers or blocklists.",
      ] },
    ],
    tableTitle: "Monitoring tools that watch the chain",
    categories: ["Uptime & DNS monitoring"],
    related: ["best-free-managed-dns", "domain-registrars-compared", "custom-domain-email-hosting-compared"],
  },
  ...citationGuides,
];

export function guideTools(g: Guide): Tool[] {
  const set = new Map<string, Tool>();
  for (const c of g.categories ?? []) for (const t of toolsInCategory(c)) set.set(t.id, t);
  for (const id of g.toolIds ?? []) set.set(id, requireTool(id));
  const list = [...set.values()].filter(g.filter ?? (() => true));
  return list.sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));
}
export const guideBySlug = (s: string) => guides.find((g) => g.slug === s);
for (const g of guides) {
  for (const r of g.related) if (!guideBySlug(r)) throw new Error(`Guide ${g.slug} links to unknown guide ${r}`);
  if (guideTools(g).length === 0) throw new Error(`Guide ${g.slug} has no tools`);
  if (g.compare) {
    if (!g.verdict) throw new Error(`Guide ${g.slug} has a comparison without a verdict`);
    if (g.compare.rows.some((row) => row.length !== g.compare!.columns.length)) throw new Error(`Guide ${g.slug} has a ragged comparison table`);
  }
}
void tools;
