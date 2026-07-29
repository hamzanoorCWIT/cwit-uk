/**
 * Shared CMS-driven Leading Services landing page (same ACF group as mobile-app).
 * CMS-only — no static / home proof content fallbacks.
 */

import type { Metadata } from "next";
import type { AccordionItem } from "@/app/components/sections/Accordion";
import Accordion from "@/app/components/sections/Accordion";
import AppFigmaSections, {
  type AppFigmaSectionsContent,
} from "@/app/components/sections/AppFigmaSections";
import FigmaHomeOurWork from "@/app/components/sections/FigmaHomeOurWork";
import ProjectContactForm from "@/app/components/sections/ProjectContactForm";
import JsonLdScript from "@/app/components/seo/JsonLdScript";
import PageBanner from "@/app/components/ui/PageBanner";
import { SECTION_HEADING_SIZE_CLASS } from "@/app/components/sections/section-heading";
import { fetchDefaultContactFormProps } from "@/app/lib/contact-api";
import { buildLandingPageJsonLd } from "@/app/lib/landing-aeo";
import {
  fetchLandingYoastSeo,
  generateLandingMetadata,
} from "@/app/lib/landing-seo";
import {
  fetchLeadingServiceForRoute,
  getLeadingServicesTemplate,
} from "@/app/lib/leading-services-api";
import { normalizeLeadingServiceTemplate } from "@/app/lib/leading-services-normalize";

export type LeadingServiceLandingConfig = {
  /** Next.js route slug, e.g. "web-app". */
  routeSlug: string;
  /** Canonical path with trailing slash, e.g. "/web-app/". */
  path: string;
  /** Optional WP leading_service database ID (or env LEADING_SERVICE_*_ID). */
  databaseId?: string | null;
  /** Title match hints when resolving the CPT by list. */
  titleHints?: string[];
  /** Optional JSON-LD label; only used if CMS banner title is empty. Prefer CMS. */
  jsonLdPageTitle?: string;
};

const emptyContent: AppFigmaSectionsContent = {
  beforeImage: "",
  logoImage: "",
  intro: { title: "", description: "", ctaLabel: "" },
  stats: [],
};

function resolveDatabaseId(config: LeadingServiceLandingConfig): string | undefined {
  const envKey = `LEADING_SERVICE_${config.routeSlug
    .toUpperCase()
    .replace(/-/g, "_")}_ID`;
  const fromEnv = process.env[envKey]?.trim();
  if (fromEnv) return fromEnv;

  const fromConfig = config.databaseId?.trim();
  if (fromConfig) return fromConfig;

  return process.env.LEADING_SERVICE_PAGE_ID?.trim() || undefined;
}

export async function generateLeadingServiceLandingMetadata(
  config: LeadingServiceLandingConfig
): Promise<Metadata> {
  return generateLandingMetadata({
    routeSlug: config.routeSlug,
    path: config.path,
    databaseId: resolveDatabaseId(config),
    // Static SEO fallback — disabled; Yoast only.
  });
}

export default async function LeadingServiceLandingPage({
  config,
}: {
  config: LeadingServiceLandingConfig;
}) {
  const databaseId = resolveDatabaseId(config);

  const cmsNode = await fetchLeadingServiceForRoute({
    routeSlug: config.routeSlug,
    databaseId,
    titleHints: config.titleHints ?? [config.routeSlug.replace(/-/g, " ")],
  });
  const cms = normalizeLeadingServiceTemplate(
    getLeadingServicesTemplate(cmsNode)
  );

  const contactForm = await fetchDefaultContactFormProps();

  // CMS only — no static / proof fallbacks.
  const content = cms?.content ?? emptyContent;
  const bannerTitle = cms?.bannerTitle || "";
  const faqItems: AccordionItem[] = cms?.faqs ?? [];
  const testimonials = cms?.testimonials ?? [];
  const clientLogos = cms?.clientLogos ?? [];

  const showIndustries = cms?.toggles.showIndustries ?? false;
  const showWhyCards = cms?.toggles.showWhyCards ?? false;
  const showWhyFullImage = cms?.toggles.showWhyFullImage ?? false;
  const showProcess = cms?.toggles.showProcess ?? false;
  const showAugmentedSection = cms?.toggles.showAugmentedSection ?? false;
  const showTechnologies = cms?.toggles.showTechnologies ?? false;
  const showOurWork = cms?.toggles.showOurWork ?? false;
  const showTestimonials = cms?.toggles.showTestimonials ?? false;
  const showClientLogos = cms?.toggles.showClientLogos ?? false;
  const realEstateSpacing = cms?.toggles.realEstateSpacing ?? false;

  const contactLine1 = cms?.contactHeadingLine1 || "";
  const contactLine2 = cms?.contactHeadingLine2 || "";
  const contactTitle =
    contactLine1 || contactLine2
      ? [contactLine1, contactLine2].filter(Boolean).join(" ")
      : (cms?.contactFormTitle || "").trim();

  const seo = await fetchLandingYoastSeo({
    routeSlug: config.routeSlug,
    path: config.path,
    databaseId,
  });
  const jsonLd = buildLandingPageJsonLd({
    path: config.path,
    pageTitle: bannerTitle || config.jsonLdPageTitle || "",
    faqs: faqItems,
    seo,
  });

  return (
    <main className="relative min-h-screen bg-black">
      {jsonLd ? <JsonLdScript content={jsonLd} /> : null}
      {bannerTitle ? (
        <PageBanner
          title={bannerTitle}
          minHeight="100vh"
          titleClassName="font-graphik text-[22px] font-[300] leading-[1.3] text-white sm:text-[32px] sm:leading-[1.35] md:text-[50px] md:leading-[1.4] lg:text-[65px] lg:leading-[1.35] xl:text-[80px] xl:leading-[1.3] 2xl:leading-[1.25]"
        />
      ) : null}
      <AppFigmaSections
        content={content}
        testimonials={showTestimonials ? testimonials : []}
        clientLogos={showClientLogos ? clientLogos : []}
        showIndustries={showIndustries}
        showWhyCards={showWhyCards}
        showWhyFullImage={showWhyFullImage}
        showProcess={showProcess}
        showAugmentedSection={showAugmentedSection}
        showTechnologies={showTechnologies}
        realEstateSpacing={realEstateSpacing}
      />

      {showOurWork && cms?.ourWork.items.length ? (
        <FigmaHomeOurWork
          items={cms.ourWork.items}
          titleOverride={cms.ourWork.title}
          sectionSubtitle={cms.ourWork.subtitle}
          ctaLabel={cms.ourWork.ctaLabel}
          ctaHref={cms.ourWork.ctaHref}
        />
      ) : null}

      {contactTitle ? (
        <ProjectContactForm
          title={contactTitle}
          titleLine1={contactLine1}
          titleLine2={contactLine2}
          figmaLayout
          contactForm={contactForm}
        />
      ) : null}
      {faqItems.length > 0 ? (
        <Accordion
          title="FAQs"
          items={faqItems}
          className="!min-h-0 !py-[122px]"
          titleClassName={`mx-auto mb-12 max-w-[1518px] px-5 text-left font-graphik ${SECTION_HEADING_SIZE_CLASS} leading-[42px] text-white md:leading-[1.28]`}
        />
      ) : null}
    </main>
  );
}
