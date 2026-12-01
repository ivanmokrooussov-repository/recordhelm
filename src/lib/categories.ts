import type { Category } from "./types";

export const categories: Category[] = [
  { slug: "spf-dkim-dmarc", name: "SPF, DKIM & DMARC", short: "DMARC", icon: "TXT",
    summary: "Checkers, report processors and hosted monitoring for the three DNS records that prove your mail is really from you." },
  { slug: "deliverability-testing", name: "Deliverability testing", short: "Testing", icon: "SPAM",
    summary: "Send a test message and see a spam score, inbox placement or a sandboxed copy before your real audience does." },
  { slug: "transactional-email-apis", name: "Transactional email APIs", short: "Sending", icon: "API",
    summary: "Services that send password resets, receipts and notifications from your app over an API or SMTP." },
  { slug: "custom-domain-email-hosting", name: "Custom-domain email hosting", short: "Hosting", icon: "MX",
    summary: "Mailboxes and forwarding for you@yourdomain: full hosting suites, budget hosts and forward-only services." },
  { slug: "privacy-focused-email", name: "Privacy-focused email", short: "Privacy", icon: "PGP",
    summary: "Email providers whose main pitch is privacy: encryption, no ads, or anonymous signup. Claims are the vendor's own." },
  { slug: "managed-dns", name: "Managed DNS", short: "DNS", icon: "NS",
    summary: "Authoritative DNS hosting: where your A, MX and TXT records live. Several have a free plan." },
  { slug: "dns-lookup-propagation", name: "DNS lookup & propagation", short: "Lookup", icon: "DIG",
    summary: "Free web tools to see what the world's resolvers return for your domain, and to debug DNSSEC." },
  { slug: "domain-registrars", name: "Domain registrars", short: "Domains", icon: "WHOIS",
    summary: "Where you buy and renew the domain itself. The registrar and the DNS host do not have to be the same company." },
  { slug: "list-verification-warm-up", name: "List verification & warm-up", short: "Lists", icon: "250",
    summary: "Check addresses before you send to them, and warm up new mailboxes so they are not treated as spam." },
  { slug: "uptime-dns-monitoring", name: "Uptime & DNS monitoring", short: "Monitor", icon: "PING",
    summary: "Alerts when a site, port or DNS answer changes or stops responding." },
];

export function categoryByName(name: string): Category | undefined {
  return categories.find((c) => c.name === name);
}
export function categoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
