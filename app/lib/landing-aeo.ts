import { buildDynamicAeoJsonLd, type AeoFaqItem } from "@/app/lib/aeo-schema";

type LandingPageJsonLdInput = {
  /** Route path with leading and trailing slash, e.g. "/fmcg/". */
  path: string;
  /** Human-readable page name used for the WebPage and breadcrumb, e.g. "FMCG". */
  pageTitle: string;
  /** Page FAQ items (AccordionItem[] is structurally compatible). */
  faqs?: AeoFaqItem[] | null;
};

/**
 * AEO/JSON-LD graph for the hardcoded landing pages (not backed by Yoast).
 * Emits Organization, WebSite, WebPage, BreadcrumbList, and — when the page
 * has FAQs — an FAQPage, matching the structured data on the public pages.
 */
export function buildLandingPageJsonLd({
  path,
  pageTitle,
  faqs,
}: LandingPageJsonLdInput): string {
  const title = pageTitle.trim();

  return buildDynamicAeoJsonLd({
    seo: null,
    path,
    pageTitle: title,
    faqs,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: title, path },
    ],
  });
}
