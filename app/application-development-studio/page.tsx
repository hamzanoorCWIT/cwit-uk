import type { Metadata } from "next";
import DigitalExperienceBanner from "@/app/components/sections/DigitalExperienceBanner";
// import DigitalExperienceServices from "@/app/components/sections/DigitalExperienceServices";
// import BackgroundImageSection from "../components/ui/BackgroundImageSection";
// import ServiceDetailSection from "../components/sections/ServiceDetailSection";
import StudioServiceCards, { StudioServiceCard } from "@/app/components/sections/StudioServiceCards";
import JsonLdScript from "@/app/components/seo/JsonLdScript";
import OurWork, { WorkItem } from "../components/sections/OurWork";
import Accordion from "../components/sections/Accordion";
import OurClients from "../components/sections/OurClients";
import {
  buildStudioOurWorkItems,
  fetchStudioPage,
  getStudioOurWorkTitle,
  getStudioPageFields,
} from "@/app/lib/studio-api";
import { fetchSiteSettings } from "@/app/lib/site-settings-api";
import { resolveImageUrl } from "@/app/lib/our-work-api";
import { fetchSeoByUri } from "@/app/lib/home-seo-api";
import { getJsonLdScriptContent, yoastSeoToMetadata } from "@/app/lib/yoast-metadata";
import type { CarouselCard } from "@/app/components/ui/Carousel";

const PAGE_ID = 736;
const APPLICATION_DEVELOPMENT_STUDIO_URI = "/application-development-studio/";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  try {
    const seo = await fetchSeoByUri(APPLICATION_DEVELOPMENT_STUDIO_URI);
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

export default async function ApplicationDevelopmentStudioPage() {
  let jsonLd: string | null = null;
  try {
    const seo = await fetchSeoByUri(APPLICATION_DEVELOPMENT_STUDIO_URI);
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

  const showClients = fields?.studioShowClients !== false;

  // Our Work — dynamic content from CMS (matching the digital-experience-studio page).
  const ourWorkTitle = getStudioOurWorkTitle(fields) || "";
  const cmsWorkItems = buildStudioOurWorkItems(fields) as WorkItem[];
  const workItems = cmsWorkItems;

  let clientsLogoSrc: string | undefined;
  if (showClients) {
    try {
      const site = await fetchSiteSettings();
      clientsLogoSrc = site.header.logoSrc?.trim() || undefined;
    } catch {
      clientsLogoSrc = undefined;
    }
  }

  const resolvedBannerBg = bannerBgUrl ? resolveImageUrl(bannerBgUrl) : undefined;
  const resolvedFullBg = fullBgUrl ? resolveImageUrl(fullBgUrl) : undefined;

  // New design — design-only placeholder content (wire to CMS later).
  const studioDetailCards: StudioServiceCard[] = [
    {
      yearLabel: "YEAR 2020",
      title: "Mobile App Development",
      description:
        "Mobile applications designed for real users and real business goals. We build apps that feel smooth, reliable, and easy to use across customer-facing and internal business needs.",
      industryLabel: "INDUSTRY",
      industryValue: "Education",
      ctaText: "Call To Action",
      ctaLink: "/contact-us",
      image: "/imgs/application-card-1.png",
      contentMaxWidth: 665,
      backgroundImage: "/imgs/application-card-bg.jpg",
      // gradient: "linear-gradient(135deg, #1C1C20 0%, #0A0A0C 100%)",
      imagePosition: "right",
    },
    {
      yearLabel: "YEAR 2020",
      title: "E-commerce Solutions",
      description:
        "Online shopping platforms built for performance, product discovery, secure payments, and scalable growth. We create e-commerce experiences that support both customer experience and business operations.",
      industryLabel: "INDUSTRY",
      industryValue: "Education",
      ctaText: "Call To Action",
      ctaLink: "/contact-us",
      image: "/imgs/application-card-2-new.png",
      imageHeight: 727,
      contentMaxWidth: 665,
      backgroundImage: "/imgs/application-card-bg-2.jpg",
      // gradient: "linear-gradient(135deg, #2F6BFF 0%, #1E4FD6 100%)",
      imagePosition: "right",
    },
    {
      yearLabel: "YEAR 2020",
      title: "Web Applications, CRM, CMS",
      description:
        "Custom web applications, CRM systems, and CMS platforms tailored to your workflows, teams, and business processes. We build systems that simplify operations and improve control.",
      industryLabel: "INDUSTRY",
      industryValue: "Education",
      ctaText: "Call To Action",
      ctaLink: "/contact-us",
      image: "/imgs/application-card-3-new.png",
      imageHeight: 750,
      imageFit: "cover",
      contentMaxWidth: 665,
      gradient: "#000000",
      imagePosition: "left",
    },
    {
      yearLabel: "YEAR 2020",
      title: "Cloud / Infrastructure",
      description:
        "Secure and reliable cloud infrastructure designed to support performance, uptime, scalability, and future development. We help businesses deploy, manage, and maintain digital platforms with confidence.",
      industryLabel: "INDUSTRY",
      industryValue: "Education",
      ctaText: "Call To Action",
      ctaLink: "/contact-us",
      image: "/imgs/application-card-4-new.png",
      imageHeight: 750,
      imageFit: "cover",
      contentMaxWidth: 665,
      gradient: "#000000",
      imagePosition: "left",
    },
  ];

  return (
    <main className="min-h-screen">
      {jsonLd ? <JsonLdScript content={jsonLd} /> : null}
      <DigitalExperienceBanner
        title={renderBannerTitle(bannerTitle)}
        subtitle="Building Digital Solutions for Growing Businesses"
        description="We build scalable applications and systems that support real business operations. From mobile apps and e-commerce platforms to web applications, CRM, CMS, and cloud infrastructure, our work is focused on performance, reliability, and long-term usability."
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
          className="relative bg-black overflow-hidden h-[300px] md:min-h-[400px] lg:min-h-[500px] xl:min-h-[600px] 2xl:min-h-[700px] min-[1720px]:min-h-[500px]"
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
      <StudioServiceCards cards={studioDetailCards} />
      {workItems.length > 0 && (
        <OurWork
          title={ourWorkTitle}
          workItems={workItems}
          ctaVariant="outline"
          className="bg-black"
          showCTA={false}
        />
      )}
      {showClients && clientsLogoSrc ? <OurClients logoSrc={clientsLogoSrc} /> : null}
      {accordionItems && accordionItems.length > 0 && (
        <Accordion title={accordionTitle} items={accordionItems} />
      )}
    </main>
  );
}
