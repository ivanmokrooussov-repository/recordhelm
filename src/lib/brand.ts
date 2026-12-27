import { alternateNames, sameAsLinks, siteName, siteUrl } from "../config";
import { categories } from "./categories";
import { tools } from "./tools";

/** Opening sentence for the homepage and About brand block. */
export const brandLead =
  "RecordHelm is a free website that lists email and DNS tools, with each fact taken from the vendor's own page.";

/** Kept separate so a reader does not confuse this site with Kubernetes Helm. */
export const brandNotHelm =
  "It is a website at record.helmhubtools.com, not the Kubernetes package manager named Helm.";

/** The site does not name a person as the maker, so the block names the family instead. */
export const brandFamilyBefore = "RecordHelm is part of the ";
export const brandFamilyLink = "Helm Hub";
export const brandFamilyAfter = " family of free websites.";

export function brandOffer(): string {
  return `It lists ${tools.length} tools in ${categories.length} categories.`;
}

/** Plain text of the visible brand block, used as the WebSite and Organization description. */
export function brandDescription(): string {
  return `${brandLead} ${brandNotHelm} ${brandOffer()} ${brandFamilyBefore}${brandFamilyLink}${brandFamilyAfter}`;
}

export function brandGraph(): Record<string, unknown> {
  const organizationId = `${siteUrl}/#organization`;
  const description = brandDescription();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: siteName,
        alternateName: [...alternateNames],
        url: `${siteUrl}/`,
        description,
        sameAs: [...sameAsLinks],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: siteName,
        alternateName: [...alternateNames],
        url: `${siteUrl}/`,
        description,
        publisher: { "@id": organizationId },
        sameAs: [...sameAsLinks],
      },
    ],
  };
}
