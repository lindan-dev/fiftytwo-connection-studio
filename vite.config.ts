import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { faqs } from "./src/lib/faqs";
import { company } from "./src/lib/siteFacts";

const SITE_URL = "https://fiftytwoormore.com";
const APP_STORE_URL = "https://apps.apple.com/app/apple-store/id6786413171";
const DESCRIPTION =
  "The 52-week intimacy streak app for couples. Log once a week, yes or no. No details. Just awareness.";

// Writes structured data (organization, app, FAQ) into the served <head>.
// The FAQ block is built from the same list the page renders.
function structuredData(): Plugin {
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

  return {
    name: "structured-data",
    transformIndexHtml: () =>
      blocks.map((block) => ({
        tag: "script",
        attrs: { type: "application/ld+json" },
        children: JSON.stringify(block).replace(/</g, "\\u003c"),
        injectTo: "head" as const,
      })),
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), structuredData(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
