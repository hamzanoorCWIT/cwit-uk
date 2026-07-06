import type { Metadata } from "next";
import DigitalExperienceBanner from "@/app/components/sections/DigitalExperienceBanner";
// import DigitalExperienceServices from "@/app/components/sections/DigitalExperienceServices";
// import BackgroundImageSection from "../components/ui/BackgroundImageSection";
// import ServiceDetailSection from "../components/sections/ServiceDetailSection";
import StudioServiceCards, { StudioServiceCard } from "@/app/components/sections/StudioServiceCards";
import FigmaHomeOurWork from "@/app/components/sections/FigmaHomeOurWork";
import JsonLdScript from "@/app/components/seo/JsonLdScript";
import Accordion from "../components/sections/Accordion";
import {
  buildStudioOurWorkItems,
  fetchStudioPage,
  getStudioOurWorkTitle,
  getStudioPageFields,
} from "@/app/lib/studio-api";
import { mapWorkItemsToHomeOurWork } from "@/app/lib/our-work-map";
import { resolveImageUrl } from "@/app/lib/our-work-api";
import { fetchSeoByUri } from "@/app/lib/home-seo-api";
import { getJsonLdScriptContent, yoastSeoToMetadata } from "@/app/lib/yoast-metadata";
import type { CarouselCard } from "@/app/components/ui/Carousel";

const PAGE_ID = 734;
const DIGITAL_EXPERIENCE_STUDIO_URI = "/digital-experience-studio/";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  try {
    const seo = await fetchSeoByUri(DIGITAL_EXPERIENCE_STUDIO_URI);
    return yoastSeoToMetadata(seo);
  } catch {
    return {};
  }
}

function renderBannerTitle(title: string) {
  const explicitParts = title
    .split(/\r?\n|<br\s*\/?>/i)
    .map((part) => part.trim())
    .filter(Boolean);

  const parts =
    explicitParts.length > 1
      ? explicitParts
      : (() => {
        const words = title.trim().replace(/\s+/g, " ").split(" ").filter(Boolean);
        if (words.length < 3) return explicitParts;
        const splitIndex = words[1]?.toLowerCase() === "and" || words[1] === "&" ? 2 : 1;
        return [words.slice(0, splitIndex).join(" "), words.slice(splitIndex).join(" ")];
      })();

  if (parts.length <= 1) return <>{title}</>;

  return (
    <>
      {parts.map((part, i) => (
        <span key={`${part}-${i}`}>
          {part}
          {i < parts.length - 1 && <br />}
        </span>
      ))}
    </>
  );
}

function normalizeStudioParagraphs(html: string | null | undefined): string[] {
  if (!html) return [];

  const paragraphMatches = Array.from(html.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi))
    .map((match) => match[1]?.replace(/<br\s*\/?>/gi, "\n"))
    .map((value) => value?.replace(/<[^>]+>/g, " ").replace(/[ \t]+/g, " ").replace(/\s*\n\s*/g, " ").trim())
    .filter(Boolean) as string[];

  if (paragraphMatches.length > 0) {
    return paragraphMatches;
  }

  return html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|li|section|article|h[1-6])>/gi, "\n\n")
    .replace(/<[^>]+>/g, " ")
    .split(/\n\s*\n/)
    .map((value) => value.replace(/[ \t]+/g, " ").replace(/\s*\n\s*/g, " ").trim())
    .filter(Boolean);
}

export default async function DigitalExperienceStudioPages() {
  let jsonLd: string | null = null;
  try {
    const seo = await fetchSeoByUri(DIGITAL_EXPERIENCE_STUDIO_URI);
    jsonLd = getJsonLdScriptContent(seo);
  } catch {
    jsonLd = null;
  }

  let fields = null;
  try {
    const res = await fetchStudioPage(PAGE_ID);
    fields = getStudioPageFields(res.data);
  } catch {
    fields = null;
  }

  const bannerTitle = fields?.studioBanner?.bannerTitle || "";
  const bannerDescription = fields?.studioBanner?.bannerDescription || "";
  const bannerVideoUrl =
    fields?.studioBanner?.bannerVideo?.node?.mediaItemUrl ||
    fields?.studioBanner?.bannerVideo?.node?.sourceUrl;
  const bannerBgUrl = fields?.studioBanner?.bannerBackgroundImage?.node?.sourceUrl;
  const fullBgUrl = fields?.studioFullBackgroundImage?.node?.sourceUrl;
  const carouselCards: CarouselCard[] = fields?.studioCarouselCards?.length
    ? fields.studioCarouselCards
      .filter(Boolean)
      .map((card) => ({
        type: "text" as const,
        title: card?.title?.trim() || "",
        subtitle: card?.subtitle?.trim() || undefined,
        description: card?.description?.trim() || undefined,
        marketInfo: card?.marketInfo?.trim() || undefined,
        backgroundColor: card?.backgroundColor?.trim() || undefined,
        textColor: card?.textColor?.trim() || undefined,
      }))
      .filter((card) => card.title || card.subtitle || card.description || card.marketInfo)
    : [];
  const introParagraphs = fields?.studioIntroParagraphs?.length
    ? fields.studioIntroParagraphs
      .flatMap((item) => normalizeStudioParagraphs(item?.paragraph))
      .filter((paragraph): paragraph is string => Boolean(paragraph))
    : [];

  const services = fields?.studioServiceDetails?.length
    ? fields.studioServiceDetails.map((s) => ({
      title: s.title || "",
      description: s.description || "",
      services: s.bulletPoints?.filter(Boolean).map((bp) => bp?.text || "") || [],
    }))
    : [];

  const accordionTitle = fields?.studioAccordionTitle || "";
  const accordionItems = fields?.studioAccordionItems?.length
    ? fields.studioAccordionItems.map((item, i) => ({
      id: i + 1,
      title: item.faqTitle || "",
      content: item.faqContent || "",
    }))
    : undefined;

  const ourWorkTitle = getStudioOurWorkTitle(fields) || "";
  const ourWorkItems = mapWorkItemsToHomeOurWork(buildStudioOurWorkItems(fields));

  const resolvedBannerBg = bannerBgUrl ? resolveImageUrl(bannerBgUrl) : undefined;
  const resolvedFullBg = fullBgUrl ? resolveImageUrl(fullBgUrl) : undefined;

  // New design — design-only placeholder content (wire to CMS later).
  const studioDetailCards: StudioServiceCard[] = [
    {
      // yearLabel: "YEAR 2020",
      title: "Website Design & Development",
      description:
        "We design and develop custom websites that balance beautiful design with performance, usability, and scalability. Every website is built around your business objectives, helping visitors become customers while creating a strong foundation for future growth.",
      // industryLabel: "INDUSTRY",
      // industryValue: "Education",
      ctaText: "Get In Touch",
      ctaLink: "/contact-us",
      image: "/imgs/digital-card-1-new.png",
      imageWidth: 820.45,
      imageHeight: 549.69,
      contentMaxWidth: 665,
      backgroundImage: "/imgs/digital-card-bg.png",
      imagePosition: "right",
    },
    {
      // yearLabel: "YEAR 2020",
      title: "Ecommerce Solutions",
      description:
        "From boutique online stores to enterprise ecommerce platforms, we build secure, scalable shopping experiences that increase conversions while making day-to-day management simple for your team.",
      // industryLabel: "INDUSTRY",
      // industryValue: "Education",
      ctaText: "Get In Touch",
      ctaLink: "/contact-us",
      image: "/imgs/digital-card-2-new.png",
      imageWidth: 987,
      imageHeight: 782,
      contentMaxWidth: 665,
      backgroundImage: "/imgs/digital-card-2-bg.png",
      gradient: "linear-gradient(135deg, #4F46E5 0%, #2E2A8F 100%)",
      imagePosition: "left",
    },
    {
      // yearLabel: "YEAR 2020",
      title: "CMS & Integrations",
      description:
        "Whether it's WordPress, a headless CMS, or a custom content platform, we build flexible systems and integrate the tools your business relies on to keep everything connected.",
      // industryLabel: "INDUSTRY",
      // industryValue: "Education",
      ctaText: "Get In Touch",
      ctaLink: "/contact-us",
      image: "/imgs/digital-card-3-new.png",
      imageWidth: 1290,
      imageHeight: 1090,
      contentMaxWidth: 665,
      imageVAlign: "center",
      backgroundImage: "/imgs/digital-card-3-bg.png",
      imagePosition: "left",
    },
    {
      // yearLabel: "YEAR 2020",
      title: "UI/UX, Design System",
      description:
        "Thoughtful user experience and interface design transform complex interactions into intuitive journeys. We create interfaces that are accessible, engaging, and designed around the way people naturally browse, interact, and make decisions.",
      contentMaxWidth: 665,
      // industryLabel: "INDUSTRY",
      // industryValue: "Education",
      ctaText: "Get In Touch",
      ctaLink: "/contact-us",
      image: "/imgs/digital-card-4-new.png",
      imageWidth: 1239,
      overlayImage: "/imgs/digtial-card-4-overlay.png",
      overlayImageWidth: 1114.54,
      overlayImageHeight: 927.1,
      contentVAlign: "center",
      backgroundImage: "/imgs/digital-card-4-bg.jpg",
      // gradient: "linear-gradient(135deg, #2A2D3A 0%, #15171F 100%)",
      imagePosition: "right",
    },
  ];

  return (
    <main className="min-h-screen">
      {jsonLd ? <JsonLdScript content={jsonLd} /> : null}
      <DigitalExperienceBanner
        title={renderBannerTitle(bannerTitle)}
        subtitle="Digital Experiences That Inspire and Perform"
        description="We design websites, interfaces, and digital journeys that feel clear, intuitive, and built around real user behaviour. From first impression to final interaction, every detail is shaped to support trust, usability, and long-term performance."
        videoSrc={bannerVideoUrl ? resolveImageUrl(bannerVideoUrl) : undefined}
        backgroundImage={
          resolvedBannerBg
            ? { src: resolvedBannerBg, alt: "Background" }
            : undefined
        }
      />
      {/* Sections below are kept for the future CMS-driven version — commented out
          while the new design (StudioServiceCards) is in place.
      <DigitalExperienceServices
        cards={carouselCards.length > 0 ? carouselCards : undefined}
        paragraphs={introParagraphs.length > 0 ? introParagraphs : undefined}
      />
      {resolvedFullBg ? (
        <BackgroundImageSection
          backgroundImage={resolvedFullBg}
          alt="Background"
          className="relative bg-black overflow-hidden h-[300px] md:h-[400px] lg:h-[500px] xl:h-[600px] 2xl:h-[700px]"
        />
      ) : null}
      {services.length > 0 &&
        services.map((service, index) => {
          const graphic =
            resolveImageUrl(fields?.studioServiceDetails?.[index]?.image?.node?.sourceUrl) ||
            resolveImageUrl(fields?.studioServiceDetails?.[index]?.image?.node?.mediaItemUrl);
          return (
            <ServiceDetailSection
              key={index}
              service={service}
              {...(graphic ? { graphicImage: graphic } : {})}
              graphicAlt={fields?.studioServiceDetails?.[index]?.image?.node?.altText || ""}
              videoSrc={
                resolveImageUrl(fields?.studioServiceDetails?.[index]?.video?.node?.mediaItemUrl) ||
                resolveImageUrl(fields?.studioServiceDetails?.[index]?.video?.node?.sourceUrl) ||
                undefined
              }
              imagePosition={index % 2 === 0 ? "right" : "left"}
              buttonText={fields?.studioServiceDetails?.[index]?.buttonText?.trim() || ""}
              redirectUrl={fields?.studioServiceDetails?.[index]?.buttonLink || undefined}
            />
          );
        })}
      */}
      <StudioServiceCards cards={studioDetailCards} contentOverlapMaxWidth={1620} />
      {ourWorkItems.length > 0 && (
        <FigmaHomeOurWork titleOverride={ourWorkTitle} items={ourWorkItems} />
      )}
      {accordionItems && accordionItems.length > 0 && (
        <Accordion title={accordionTitle} items={accordionItems} />
      )}
    </main>
  );
}
