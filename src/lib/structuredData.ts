import { faqs } from "./faqs";
import { company } from "./siteFacts";
import { SITE_URL } from "./pageMeta";

const APP_STORE_URL = "https://apps.apple.com/app/apple-store/id6786413171";
const DESCRIPTION =
  "The 52-week intimacy streak app for couples. Log once a week, yes or no. No details. Just awareness.";

// Structured data (organization, app, FAQ) written into every page's <head>.
// The FAQ block is built from the same list the page renders.
const blocks = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "fiftytwoormore",
    legalName: company.legalName,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/android-chrome-512x512.png`,
    email: company.email,
    ...(company.profiles.length ? { sameAs: company.profiles } : {}),
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "fiftytwoormore",
    description: DESCRIPTION,
    url: `${SITE_URL}/`,
    downloadUrl: APP_STORE_URL,
    operatingSystem: "iOS",
    applicationCategory: "LifestyleApplication",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      description: "Free during beta. No credit card.",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.supportLink ? `${faq.answer} on our website.` : faq.answer,
      },
    })),
  },
];

export const structuredDataScripts = blocks.map((block) => ({
  type: "application/ld+json",
  children: JSON.stringify(block).replace(/</g, "\\u003c"),
}));
