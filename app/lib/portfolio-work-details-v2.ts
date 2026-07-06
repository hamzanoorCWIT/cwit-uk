import { normalizeDescriptionHtml } from "@/app/lib/cms-description-html";
import type { SliderCard } from "@/app/components/ui/HorizontalScrollSlider";
import type { PortfolioBySlug, PortfolioDetailsFields } from "@/app/lib/our-work-api";
import { resolveImageUrl, extractPortfolioDetails, resolveMediaVideoUrl } from "@/app/lib/our-work-api";

export type WorkDetailsV2Metric = { title: string; value: string };

export type WorkDetailsV2Testimonial = {
  quoteHtml: string;
  author: string;
  role: string;
};

export type WorkDetailsV2RelatedItem = {
  title: string;
  description: string;
  image?: string;
  href?: string;
};

export type WorkDetailsV2ViewModel = {
  overviewHtml: string;
  brandName: string;
  brandLogoUrl?: string;
  deliverablesLabel: string;
  deliverablesText: string;
  platformsText: string;
  heroImage?: string;
  heroVideoSrc?: string;
  heroImageMobile?: string;
  heroVideoSrcMobile?: string;
  heroAlt: string;
  storyTitle: string;
  storyHtml: string;
  chips: string[];
  metrics: WorkDetailsV2Metric[];
  featureImage?: string;
  featureVideoSrc?: string;
  featureImageMobile?: string;
  featureVideoSrcMobile?: string;
  featureAlt: string;
  showcaseCards: SliderCard[];
  testimonials: WorkDetailsV2Testimonial[];
  contactHeadingSub: string;
  contactHeadingMain: string;
  relatedWork: WorkDetailsV2RelatedItem[];
  relatedWorkCtaLabel: string;
};

type ExtendedPortfolioDetails = PortfolioDetailsFields & {
  overviewHeadline?: string | null;
  overviewHighlight?: string | null;
  brandName?: string | null;
  brandLogo?: { node?: { sourceUrl?: string | null; altText?: string | null } | null } | null;
  platforms?: string | null;
  showcaseCards?: Array<{
    cardType?: string | string[] | null;
    title?: string | null;
    subtitle?: string | null;
    description?: string | null;
    image?: {
      node?: { sourceUrl?: string | null; mediaItemUrl?: string | null; altText?: string | null } | null;
    } | null;
    backgroundClass?: string | null;
    textColorClass?: string | null;
  } | null> | null;
  capabilityCards?: Array<{
    cardHeading?: string | null;
    cardSubtext?: string | null;
  } | null> | null;
  contactHeadingSub?: string | null;
  contactHeadingMain?: string | null;
};

type ExtendedTestimonial = {
  testimonialText?: string | null;
  testimonialRating?: number | null;
  testimonialAuthor?: string | null;
  testimonialRole?: string | null;
};

function stripHtml(value: string): string {
  return value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function sanitizeStoryHtml(html: string): string {
  return html
    .replace(/\sclass="[^"]*"/gi, "")
    .replace(/\sclass='[^']*'/gi, "")
    .trim();
}

function asStoryHtml(value: string | null | undefined): string {
  if (!value?.trim()) return "";
  const html = /<[a-z][\s\S]*>/i.test(value) ? value.trim() : normalizeDescriptionHtml(value);
  return sanitizeStoryHtml(html);
}

function asHtml(value: string | null | undefined, preserveRichText = false): string {
  if (!value?.trim()) return "";
  if (preserveRichText || /<[a-z][\s\S]*>/i.test(value)) {
    return value.trim();
  }
  return normalizeDescriptionHtml(value);
}

function appendOverviewHighlight(headlineHtml: string, highlight: string): string {
  if (!highlight.trim()) return headlineHtml;

  const trimmedHeadline = headlineHtml.trim();
  if (trimmedHeadline.includes(highlight)) {
    if (/<strong[^>]*>[\s\S]*?<\/strong>/i.test(trimmedHeadline)) {
      return trimmedHeadline;
    }
    return trimmedHeadline.replace(highlight, `<strong>${highlight}</strong>`);
  }

  const strong = `<strong>${highlight}</strong>`;
  if (/<\/p>\s*$/i.test(trimmedHeadline)) {
    return trimmedHeadline.replace(/<\/p>\s*$/i, ` ${strong}</p>`);
  }

  return `${trimmedHeadline} ${strong}`;
}

function buildOverviewHtml(
  pd: ExtendedPortfolioDetails | null | undefined,
  portfolioTitle: string
): string {
  const headline = pd?.overviewHeadline?.trim();
  const highlight = pd?.overviewHighlight?.trim();

  if (headline) {
    const headlineHtml = asHtml(headline, true);
    return highlight ? appendOverviewHighlight(headlineHtml, highlight) : headlineHtml;
  }

  const description = pd?.description?.trim() || "";

  if (description && highlight) {
    const plain = stripHtml(description);
    if (plain.includes(highlight)) {
      return description.replace(
        highlight,
        `<strong>${highlight}</strong>`
      );
    }
    return `${asHtml(description)} <strong>${highlight}</strong>`;
  }

  if (description) return asHtml(description);
  return portfolioTitle.trim();
}

function joinNames(
  items: Array<{ [key: string]: string | null | undefined } | null> | null | undefined,
  key: string
): string {
  return (items ?? [])
    .filter(Boolean)
    .map((item) => item?.[key]?.trim())
    .filter(Boolean)
    .join(", ");
}

function mapShowcaseCards(pd: ExtendedPortfolioDetails | null | undefined): SliderCard[] {
  const fromCms = (pd?.showcaseCards ?? [])
    .filter(Boolean)
    .map((item) => {
      const imgUrl =
        resolveImageUrl(item?.image?.node?.sourceUrl) ??
        resolveImageUrl(item?.image?.node?.mediaItemUrl);
      const cardTypeValue = Array.isArray(item?.cardType)
        ? item.cardType.find((value) => typeof value === "string" && value.trim())
        : item?.cardType;
      const rawType = cardTypeValue?.trim().toLowerCase().replace(/[\s-]+/g, "_");
      const type =
        rawType?.includes("image") ? ("image" as const)
        : rawType?.includes("text") ? ("text" as const)
        : imgUrl ? ("image" as const)
        : ("text" as const);

      return {
        type,
        title: item?.title?.trim() || "",
        subtitle: item?.subtitle?.trim() || undefined,
        description: item?.description?.trim()?.replace(/\n/g, "\n") || undefined,
        image: imgUrl,
        backgroundColor: item?.backgroundClass?.trim() || undefined,
        textColor: item?.textColorClass?.trim() || undefined,
      };
    })
    .filter((card) => card.title || card.description || card.image);

  if (fromCms.length) return fromCms;

  return (pd?.capabilityCards ?? [])
    .filter(Boolean)
    .map((card) => ({
      type: "text" as const,
      title: card?.cardHeading?.trim() || "",
      description: card?.cardSubtext?.trim() || undefined,
    }))
    .filter((card) => card.title || card.description);
}

function normalizeRelatedHref(link: string | null | undefined): string | undefined {
  const trimmed = link?.trim();
  if (!trimmed) return undefined;

  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const url = new URL(trimmed);
      if (url.pathname && url.pathname !== "/") {
        return url.pathname.endsWith("/") ? url.pathname.slice(0, -1) : url.pathname;
      }
    } catch {
      return trimmed;
    }
    return trimmed;
  }

  if (trimmed.startsWith("/")) {
    return trimmed.endsWith("/") && trimmed.length > 1 ? trimmed.slice(0, -1) : trimmed;
  }

  return `/portfolio/${trimmed.replace(/^\/+|\/+$/g, "")}`;
}

function mapRelatedWorkItems(
  pd: ExtendedPortfolioDetails | null | undefined
): WorkDetailsV2RelatedItem[] {
  return (pd?.relatedWorkItems ?? [])
    .filter(Boolean)
    .map((item) => {
      const image =
        resolveImageUrl(item?.relatedWorkImage?.node?.sourceUrl) ??
        resolveImageUrl(item?.relatedWorkImage?.node?.mediaItemUrl);
      const title = item?.relatedWorkTitle?.trim() || "";
      const description = item?.relatedWorkDescription?.trim() || "";
      const href = normalizeRelatedHref(item?.relatedWorkLink);
      if (!title && !description && !image) return null;
      return { title, description, image, href };
    })
    .filter(Boolean) as WorkDetailsV2RelatedItem[];
}

export function normalizeWorkDetailsV2(
  portfolio: PortfolioBySlug["portfolio"],
  relatedFallback: WorkDetailsV2RelatedItem[] = []
): WorkDetailsV2ViewModel | null {
  if (!portfolio) return null;

  const pd = (portfolio.portfolioDetails ?? null) as ExtendedPortfolioDetails | null;
  const portfolioTitle = portfolio.title?.trim() || "";

  const heroImage =
    resolveImageUrl(pd?.backgroundImage?.node?.sourceUrl) ??
    resolveImageUrl(pd?.backgroundImage?.node?.mediaItemUrl) ??
    resolveImageUrl(pd?.heroBackgroundImage?.node?.sourceUrl) ??
    resolveImageUrl(pd?.heroBackgroundImage?.node?.mediaItemUrl);

  const heroVideoSrc =
    resolveMediaVideoUrl(pd?.heroVideoUrl) ?? resolveMediaVideoUrl(pd?.heroVideo);

  const heroImageMobile =
    resolveImageUrl(pd?.heroImageMobile?.node?.sourceUrl) ??
    resolveImageUrl(pd?.heroImageMobile?.node?.mediaItemUrl);

  const heroVideoSrcMobile =
    resolveMediaVideoUrl(pd?.heroVideoMobileUrl) ??
    resolveMediaVideoUrl(pd?.heroVideoMobile);

  const featureImage =
    resolveImageUrl(pd?.fullWidthBackgroundImage?.node?.sourceUrl) ??
    resolveImageUrl(pd?.fullWidthBackgroundImage?.node?.mediaItemUrl) ??
    resolveImageUrl(pd?.stayImage?.node?.sourceUrl ?? pd?.stayImage?.node?.mediaItemUrl);

  const featureVideoSrc =
    resolveMediaVideoUrl(pd?.featureVideoUrl) ?? resolveMediaVideoUrl(pd?.featureVideo);

  const featureImageMobile =
    resolveImageUrl(pd?.featureImageMobile?.node?.sourceUrl) ??
    resolveImageUrl(pd?.featureImageMobile?.node?.mediaItemUrl);

  const featureVideoSrcMobile =
    resolveMediaVideoUrl(pd?.featureVideoMobileUrl) ??
    resolveMediaVideoUrl(pd?.featureVideoMobile);

  const metrics = (pd?.performanceMetrics ?? [])
    .filter(Boolean)
    .map((metric) => ({
      title: metric?.metricTitle?.trim() || "",
      value: metric?.metricValue?.trim() || "",
    }))
    .filter((metric) => metric.title || metric.value);

  const chips = (pd?.servicesList ?? [])
    .map((service) => service?.serviceName?.trim())
    .filter(Boolean) as string[];

  const testimonials = (pd?.testimonials ?? []) as ExtendedTestimonial[];
  const mappedTestimonials: WorkDetailsV2Testimonial[] = testimonials
    .filter((item) => item?.testimonialText?.trim())
    .map((item) => ({
      quoteHtml: asHtml(item.testimonialText!),
      author: item.testimonialAuthor?.trim() || "Client",
      role: item.testimonialRole?.trim() || "",
    }));

  const relatedFromCms = mapRelatedWorkItems(pd);

  const storyHtml =
    asStoryHtml(pd?.industryDescription) ||
    (pd?.stayParagraphs ?? [])
      .map((p) => p?.paragraphText?.trim())
      .filter(Boolean)
      .map((text) => asStoryHtml(text))
      .join("");

  return {
    overviewHtml: buildOverviewHtml(pd, portfolioTitle),
    brandName: pd?.brandName?.trim() || portfolioTitle,
    brandLogoUrl: resolveImageUrl(pd?.brandLogo?.node?.sourceUrl),
    deliverablesLabel: pd?.deliveredTitle?.trim() || "Deliverables",
    deliverablesText: joinNames(pd?.deliverables, "deliverableName"),
    platformsText:
      pd?.platforms?.trim() ||
      joinNames(pd?.servicesList, "serviceName") ||
      "",
    heroImage,
    heroVideoSrc,
    heroImageMobile,
    heroVideoSrcMobile,
    heroAlt:
      pd?.backgroundImage?.node?.altText?.trim() ||
      pd?.heroBackgroundImage?.node?.altText?.trim() ||
      pd?.heroImageMobile?.node?.altText?.trim() ||
      portfolioTitle,
    storyTitle: pd?.industryTitle?.trim() || pd?.deliveredTitle?.trim() || "Project Story",
    storyHtml,
    chips,
    metrics,
    featureImage,
    featureVideoSrc,
    featureImageMobile,
    featureVideoSrcMobile,
    featureAlt:
      pd?.fullWidthBackgroundImageAlt?.trim() ||
      pd?.fullWidthBackgroundImage?.node?.altText?.trim() ||
      pd?.featureImageMobile?.node?.altText?.trim() ||
      pd?.stayImage?.node?.altText?.trim() ||
      portfolioTitle,
    showcaseCards: mapShowcaseCards(pd),
    testimonials: mappedTestimonials,
    contactHeadingSub:
      pd?.contactHeadingSub?.trim() || "Efficient, Scalable, Reliable",
    contactHeadingMain: pd?.contactHeadingMain?.trim() || "Let's talk!",
    relatedWork: relatedFromCms.length ? relatedFromCms : relatedFallback,
    relatedWorkCtaLabel: "Complete portfolio",
  };
}

export function mapPortfoliosToRelatedFallback(
  nodes: Array<{
    slug?: string | null;
    title?: string | null;
    excerpt?: string | null;
    homePortfolioListing?: {
      portfolioListingDescription?: string | null;
    } | null;
    portfolioDetails?: {
      backgroundImage?: { node?: { sourceUrl?: string | null } | null } | null;
      heroBackgroundImage?: { node?: { sourceUrl?: string | null } | null } | null;
    } | null;
  } | null> | null | undefined,
  currentSlug: string,
  limit = 3
): WorkDetailsV2RelatedItem[] {
  return (nodes ?? [])
    .filter(Boolean)
    .filter((node) => node?.slug?.trim() && node.slug !== currentSlug)
    .slice(0, limit)
    .map((node) => {
      const slug = node?.slug?.trim() || "";
      const details = extractPortfolioDetails(node);
      const image =
        resolveImageUrl(details?.backgroundImage?.node?.sourceUrl) ??
        resolveImageUrl(details?.backgroundImage?.node?.mediaItemUrl);
      return {
        title: node?.title?.trim() || "",
        description:
          node?.homePortfolioListing?.portfolioListingDescription?.trim() ||
          stripHtml(node?.excerpt || ""),
        image,
        href: slug ? `/portfolio/${slug}` : undefined,
      };
    })
    .filter((item) => item.title || item.image);
}
