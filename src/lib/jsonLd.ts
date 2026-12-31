import { aiUsage, billingOpen, monthlySeatUsd, teamDescription } from "@/content/pricing";
import { SITE_NAME, SITE_URL } from "@/lib/metadata";
import type { FaqItem, FeaturePage } from "@/lib/types";

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;

/**
 * Site-wide graph: the company and the site itself.
 *
 * Deliberately omitted:
 * - `sameAs` — no verified public social profiles to claim.
 * - `foundingDate` — not confirmed.
 */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "TeraCode",
      url: SITE_URL,
      logo: `${SITE_URL}/apple-icon`,
      brand: { "@type": "Brand", name: SITE_NAME },
      email: "contact@teracode.ai",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "contact@teracode.ai",
        availableLanguage: "English",
      },
    },
    {
      "@type": "WebSite",
      "@id": SITE_ID,
      name: SITE_NAME,
      url: SITE_URL,
      publisher: { "@id": ORG_ID },
      inLanguage: "en",
    },
  ],
};

/** FAQPage, built from the same source the visible accordion renders. */
export function faqJsonLd(items: FaqItem[], path = "/") {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}${path}#faq`,
    isPartOf: { "@id": SITE_ID },
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/**
 * A product page: the software itself plus a breadcrumb. `released` is false
 * for products that are not yet available, which carry no offer.
 */
export function productJsonLd(feature: Pick<FeaturePage, "slug" | "name" | "category" | "heroBody">, released: boolean) {
  const url = `${SITE_URL}/products/${feature.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${url}#software`,
        name: "TeraCode",
        alternateName: feature.name,
        url,
        applicationCategory: "DeveloperApplication",
        applicationSubCategory: feature.category ?? "Code review",
        operatingSystem: "Web",
        description: feature.heroBody,
        publisher: { "@id": ORG_ID },
        ...(released && billingOpen
          ? {
              offers: {
                "@type": "Offer",
                price: monthlySeatUsd,
                priceCurrency: "USD",
                availability: "https://schema.org/InStock",
                description: `${teamDescription} ${aiUsage}`,
              },
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: feature.name, item: url },
        ],
      },
    ],
  };
}
