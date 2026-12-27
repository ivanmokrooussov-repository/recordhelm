/**
 * Short citation pages. Every third-party sentence comes from a page opened on
 * December 19, 2026. The comparison caption is the month of that read.
 * Directory rows elsewhere keep their own date_verified and are not rewritten here.
 */
export const tableChecked = "Checked December 2026";
export const pagesRead = "Official pages read December 19, 2026.";

type Cell = string | { label: string; href: string };

export const citationGuides = [
  {
    slug: "best-free-dmarc-checker",
    title: "Best free DMARC checker – RecordHelm (record.helmhubtools.com)",
    h1: "Best free DMARC checker",
    description: "Which free DMARC page to open for a record lookup, a weekly digest, or a parser you run yourself. Facts are from each official page, read December 19, 2026.",
    lede: "“Free DMARC checker” covers two different jobs: reading the DNS record, and reading the reports receivers send later. The fit below follows what each page says it does.",
    verdict: "For a free lookup of the published DMARC record, with no account, use the MxToolbox DMARC Record Checker. Its page says that checker is free and that collecting reports over time is a separate paid product. For a free reading of those reports, use Postmark’s weekly digest or dmarcian’s $0 Personal plan, and stay inside the limits those pages state. Use parsedmarc only if you will run the parser yourself. dmarcian’s Domain Checker and DMARC Inspector pages also showed a maintenance notice on the day they were read, so this page does not claim either one completed a lookup.",
    readOn: pagesRead,
    sections: [
      { h: "What was opened", p: [
        "On December 19, 2026 the pages opened were the MxToolbox DMARC Record Checker, the Postmark DMARC digest page, the dmarcian pricing page, the dmarcian Domain Checker, the dmarcian DMARC Inspector, and the parsedmarc README on GitHub. The MxToolbox page says it was last updated December 15, 2026.",
        "The older directory guide for DMARC report tools still uses the dates on those rows. This page does not replace that table, and it does not put these tools in alphabetical order.",
      ] },
      { h: "A lookup is not a report inbox", p: [
        "MxToolbox’s checker page says it looks up the TXT record at _dmarc, shows each tag, and flags syntax errors, a missing or unenforced policy, duplicate records, and reporting addresses that will not accept reports. It says no sign-up is needed. The same page says collecting and reading the reports over time is Delivery Center, its paid DMARC reporting service.",
        "Postmark’s digest page says it processes reports from major mailbox providers into a weekly email, “absolutely free.” The comparison on that page puts the free column at the top 10 mail sources, with 5 IP addresses each, 7 days of history, no web dashboard, recommendations by email only, and no user management. The paid column on the same page is $14 a month per domain, with a 14-day trial, all mail sources, 60 days of history, a web dashboard, and weekly and monthly digests.",
        "dmarcian’s pricing page shows a Personal plan at $0 per month and says it offers free accounts for non-business personal use. It says that plan allows a maximum of two active domains that send less than 1,250 emails a month, for domains used for things like family photos or hobbies. It says Personal plans are audited, and a domain associated with a business will expire.",
      ] },
      { h: "Checkers that were under maintenance", p: [
        "dmarcian’s Domain Checker page says the tool inspects DMARC, SPF, and DKIM records. The DMARC Inspector page describes a diagnostic tool that inspects a domain’s DMARC policy. On December 19, 2026 both pages also said: “Our tools are under maintenance. Please try again later.” Both say they will not store what you enter or use it for sales or marketing. Because of the maintenance notice, neither tool is treated here as a checker that returned a result that day.",
      ] },
      { h: "The self-hosted parser", p: [
        "The parsedmarc README describes a Python module and command-line tool for parsing DMARC reports. It says that, with Elasticsearch and Kibana, Splunk, or OpenSearch and Grafana, it works as a self-hosted open-source alternative to commercial report services, and it names Dmarcian among them. It says it parses aggregate and failure reports, and that it can read reports from an inbox over IMAP, Microsoft Graph, or the Gmail API. The README does not list a price.",
      ] },
    ],
    tableTitle: "Comparison",
    compare: {
      columns: ["Tool", "Job the page describes", "Price the page states", "Account"],
      rows: [
        [
          { label: "MxToolbox DMARC Record Checker", href: "/tools/mxtoolbox/" },
          "Looks up the DMARC TXT record, shows each tag, and flags syntax, policy, duplicate records, and reporting addresses. The page says report collection over time is a different, paid product.",
          "The checker is free. Delivery Center, the reporting service, is paid.",
          "None. The page says no sign-up is needed.",
        ],
        [
          { label: "Postmark DMARC digest", href: "/tools/postmark-dmarc/" },
          "Turns mailbox-provider DMARC reports into a weekly email. The free column is the top 10 sources, 5 IPs each, 7 days of history, and email-only recommendations.",
          "Free for that weekly digest. The other column is $14 a month per domain, with a 14-day trial.",
          "The form asks for an email address and a domain. The page calls the digest free.",
        ],
        [
          { label: "dmarcian Personal", href: "/tools/dmarcian/" },
          "Hosted DMARC management for non-business personal use: a maximum of two active domains that send less than 1,250 emails a month.",
          "$0 per month for Personal. The page says a business domain on this plan will expire.",
          "An account. The pricing page is a sign-up for the plan.",
        ],
        [
          { label: "parsedmarc", href: "/tools/parsedmarc/" },
          "Software you run yourself to parse aggregate and failure DMARC reports, including reports fetched from an inbox.",
          "The README does not list a price. It describes a self-hosted open-source parser.",
          "No vendor account is described.",
        ],
      ] as (string | Cell)[][],
    },
    sources: [
      { label: "MxToolbox DMARC Record Checker (page says last updated December 15, 2026)", href: "https://mxtoolbox.com/dmarc.aspx" },
      { label: "Postmark DMARC digest", href: "https://dmarc.postmarkapp.com/" },
      { label: "dmarcian pricing", href: "https://dmarcian.com/pricing/" },
      { label: "dmarcian Domain Checker", href: "https://dmarcian.com/domain-checker/" },
      { label: "dmarcian DMARC Inspector", href: "https://dmarcian.com/dmarc-inspector/" },
      { label: "parsedmarc README", href: "https://github.com/domainaware/parsedmarc" },
    ],
    toolIds: ["mxtoolbox", "dmarcian", "postmark-dmarc", "parsedmarc"],
    related: ["alternatives-to-mxtoolbox-dmarc", "dmarc-report-tools-compared", "how-to-set-up-spf-dkim-dmarc"],
  },
  {
    slug: "alternatives-to-mxtoolbox-dmarc",
    title: "Alternatives to the MxToolbox DMARC checker – RecordHelm (record.helmhubtools.com)",
    h1: "Alternatives to the MxToolbox DMARC checker",
    description: "What can stand in for MxToolbox’s free DMARC record checker, limited to tools whose own pages were read on December 19, 2026.",
    lede: "An alternative has to do the job you actually needed. MxToolbox’s checker page describes a no-account lookup of one DNS record. The other tools below describe report reading, or a checker page that was under maintenance.",
    verdict: "dmarcian’s Domain Checker is the listed page that also says it inspects DMARC, SPF, and DKIM, but on December 19, 2026 that page said the tools were under maintenance, so it is not treated here as a working substitute. Postmark’s free digest and parsedmarc are alternatives for reading reports after you publish a rua address. They do not describe MxToolbox’s no-account syntax, duplicate-record, and reporting-address flags. If that lookup is the job, the MxToolbox page is the one that says it does it for free.",
    readOn: pagesRead,
    sections: [
      { h: "What “alternative” means here", p: [
        "The MxToolbox page says the checker is free, needs no account, and flags syntax errors, a missing or unenforced policy, duplicate records, and reporting addresses that will not accept reports. It says ongoing report collection is Delivery Center, a paid product. A tool that only reads weekly XML is a different product, even when both are called DMARC tools.",
        "Nothing on this page is a lab test of which checker finds more problems. The cells are what each site’s own page said on December 19, 2026.",
      ] },
      { h: "Why two dmarcian pages are not scored as lookups", p: [
        "The Domain Checker page says it inspects DMARC, SPF, and DKIM. The Inspector page describes a diagnostic look at the DMARC policy. Both, on the day they were read, also displayed “Our tools are under maintenance. Please try again later.” Both say they will not store what you enter or use it for sales or marketing. The $0 Personal plan on the pricing page is a hosted account for non-business domains, not the public checker.",
      ] },
    ],
    tableTitle: "Comparison",
    compare: {
      columns: ["Tool", "Record lookup, as the page describes it", "Reading reports over time", "Price the page states"],
      rows: [
        [
          { label: "MxToolbox DMARC Record Checker", href: "/tools/mxtoolbox/" },
          "Yes. It looks up the TXT record at _dmarc and flags syntax, policy, duplicates, and reporting addresses. No sign-up.",
          "Not in the checker. The page says that job is Delivery Center, which is paid.",
          "The checker is free and needs no account.",
        ],
        [
          { label: "dmarcian Domain Checker", href: "/tools/dmarcian/" },
          "The page says it inspects DMARC, SPF, and DKIM. The same page said the tools were under maintenance on December 19, 2026, so no completed lookup is claimed.",
          "The pricing page’s $0 Personal plan is a separate hosted product: a maximum of two active non-business domains that send less than 1,250 emails a month.",
          "The checker page does not put a price on one inspection. Personal is $0 per month, with the limits above.",
        ],
        [
          { label: "Postmark DMARC digest", href: "/tools/postmark-dmarc/" },
          "Not described. The page is a signup for report digests, not a public record lookup.",
          "Yes. A free weekly email: top 10 sources, 5 IPs each, 7 days of history. The paid column adds a dashboard, 60 days, and all sources.",
          "Free for the weekly digest. $14 a month per domain for the paid column, with a 14-day trial.",
        ],
        [
          { label: "parsedmarc", href: "/tools/parsedmarc/" },
          "Not described. The README is a parser for reports you already have.",
          "Yes, on a computer you run. It parses aggregate and failure reports and can pull them from an inbox.",
          "No price is listed. The README calls it self-hosted and open source.",
        ],
      ] as (string | Cell)[][],
    },
    sources: [
      { label: "MxToolbox DMARC Record Checker (page says last updated December 15, 2026)", href: "https://mxtoolbox.com/dmarc.aspx" },
      { label: "dmarcian Domain Checker", href: "https://dmarcian.com/domain-checker/" },
      { label: "dmarcian DMARC Inspector", href: "https://dmarcian.com/dmarc-inspector/" },
      { label: "dmarcian pricing", href: "https://dmarcian.com/pricing/" },
      { label: "Postmark DMARC digest", href: "https://dmarc.postmarkapp.com/" },
      { label: "parsedmarc README", href: "https://github.com/domainaware/parsedmarc" },
    ],
    toolIds: ["mxtoolbox", "dmarcian", "postmark-dmarc", "parsedmarc"],
    related: ["best-free-dmarc-checker", "dmarc-report-tools-compared", "how-to-set-up-spf-dkim-dmarc"],
  },
  {
    slug: "cloudflare-email-routing-vs-improvmx",
    title: "Cloudflare Email Routing vs ImprovMX – RecordHelm (record.helmhubtools.com)",
    h1: "Cloudflare Email Routing vs ImprovMX",
    description: "Inbound forwarding limits from Cloudflare’s Email Service docs and ImprovMX’s pricing page, both read on December 19, 2026.",
    lede: "Both pages describe a way to receive mail at your own domain and pass it on. They do not describe the same limits, and the Cloudflare docs split routing (inbound) from sending (outbound).",
    verdict: "Use Cloudflare Email Routing when the domain is one of the domains in a Cloudflare zone and you want inbound mail that the pricing page calls unlimited on the Workers Free plan, within the rule limits on the limits page. Use ImprovMX’s free plan when you want the numbers on its pricing page: 1 domain, 25 aliases, and 500 forwarded emails a day, and you do not need SMTP sending on that plan. ImprovMX’s free row lists 0 SMTP sends. Cloudflare’s free Email Sending, on the pricing page, sends only to verified destination addresses.",
    readOn: pagesRead,
    sections: [
      { h: "Which Cloudflare pages", p: [
        "On December 19, 2026, https://developers.cloudflare.com/email-routing/ redirected to the Cloudflare Email Service overview. That overview says it was last updated November 24, 2026. It says Email Routing processes incoming email with Workers or forwards it to destination addresses, and that Email Routing is available on the Workers Free and Workers Paid plans.",
        "The pricing page, also last updated November 24, 2026, lists inbound Email Routing as Unlimited on both the Workers Free and Workers Paid plans. It says that on the Workers Free plan, Email Sending sends only to verified destination addresses in the account, and that sending to any other recipient requires the Workers Paid plan. It says sends to verified destination addresses are free on both plans, including when only Email Routing is configured.",
        "The limits page says it was last updated December 15, 2026. It lists 30 domains per zone for Email Routing and Email Sending combined, including the apex domain; 200 routing rules per domain; 200 destination addresses per account; and a 25 MiB inbound message size. It says each routing rule maps one email pattern to one destination address or one Worker, and that forwarding one pattern to several destinations takes a Worker. Those destinations have to be verified.",
      ] },
      { h: "Which ImprovMX pages", p: [
        "The pricing page lists a Free plan at $0 with 1 domain, 25 aliases, 500 emails forwarded per day, 7-day email log retention, a 99% uptime guarantee, API access, and 0 emails sent via SMTP. Its FAQ says the free plan covers most forwarding features, that sending email is a reason to upgrade, and that the free plan is being kept.",
        "The homepage says: “We do not read your emails and never will.” The Cloudflare overview, pricing, and limits pages read for this table do not make a matching statement, so none is entered for Cloudflare.",
      ] },
    ],
    tableTitle: "Comparison",
    compare: {
      columns: ["Question", "Cloudflare Email Routing", "ImprovMX"],
      rows: [
        [
          "What the page says it does",
          "Processes incoming email with Workers or forwards it to destination addresses. Available on the Workers Free and Workers Paid plans.",
          "Forwards email for a custom domain. The free-plan numbers below are from the pricing page.",
        ],
        [
          "Inbound price",
          "The pricing page lists inbound Email Routing as Unlimited on Workers Free and Workers Paid.",
          "The Free plan is $0. The FAQ says that plan is being kept.",
        ],
        [
          "Limits stated for the free path",
          "Limits page: 200 routing rules per domain, 200 destination addresses per account, 25 MiB inbound messages, and 30 domains per zone for Routing and Sending combined. One rule maps one pattern to one destination or one Worker.",
          "Free plan: 1 domain, 25 aliases, 500 emails forwarded per day, 7-day log retention, API access, and a 99% uptime guarantee on that row.",
        ],
        [
          "Sending outbound mail",
          "On Workers Free, Email Sending goes only to verified destination addresses. Other recipients need Workers Paid. Sends to verified addresses are free.",
          "The free plan lists 0 emails sent via SMTP. The FAQ says to upgrade for sending.",
        ],
        [
          "A privacy sentence on the page",
          "Not stated on the overview, pricing, or limits pages read for this table.",
          "The homepage says: “We do not read your emails and never will.”",
        ],
      ] as (string | Cell)[][],
    },
    sources: [
      { label: "Cloudflare Email Service overview (email-routing URL redirected here; page says last updated November 24, 2026)", href: "https://developers.cloudflare.com/email-service/" },
      { label: "Cloudflare Email Service pricing (page says last updated November 24, 2026)", href: "https://developers.cloudflare.com/email-service/platform/pricing/" },
      { label: "Cloudflare Email Service limits (page says last updated December 15, 2026)", href: "https://developers.cloudflare.com/email-service/platform/limits/" },
      { label: "ImprovMX homepage", href: "https://improvmx.com/" },
      { label: "ImprovMX pricing", href: "https://improvmx.com/pricing/" },
    ],
    toolIds: ["cloudflare-email-routing", "improvmx"],
    related: ["free-email-forwarding-custom-domain", "custom-domain-email-hosting-compared", "how-to-set-up-spf-dkim-dmarc"],
  },
];
