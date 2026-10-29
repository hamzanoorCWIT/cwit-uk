import defaults from "./ai-page-defaults.json";
import optimizedImages from "./ai-image-map.json";
import { AI_PAGE_QUERY, AI_STONE_REVEAL_QUERY } from "./ai-page-query";
import { fetchWordPressGraphQL, getWordPressGraphqlEndpoint } from "./wordpress-graphql";

export type AiPageContent = typeof defaults;
// Matches the AI page location in the supplied ACF export.
export const AI_PAGE_ID = process.env.WORDPRESS_AI_PAGE_ID?.trim() || "4869";

function record(value: unknown): Record<string, unknown> | undefined {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? value as Record<string, unknown>
    : undefined;
}

function firstString(...values: unknown[]): string | undefined {
  for (const value of values) {
    if (typeof value === "string" && value.trim()) return value.trim();
  }
}

/** Upload object, third-party URL, or a repeater row with both. */
function mediaUrl(value: unknown): string | undefined {
  if (typeof value === "string") return firstString(value);
  const row = record(value);
  if (!row) return undefined;
  const node = record(row.node);
  return firstString(
    row.url,
    mediaUrl(row.image),
    mediaUrl(row.file),
    row.value,
    node?.sourceUrl,
    node?.mediaItemUrl,
    node?.link,
    row.sourceUrl,
    row.mediaItemUrl,
    row.link,
  );
}

function pickMedia(...candidates: unknown[]): unknown {
  for (const candidate of candidates) {
    const url = mediaUrl(candidate);
    if (url) return url;
  }
}

/** ACF repeaters represent string lists as rows with upload, URL, or `value`. */
function normalize(fallback: unknown, value: unknown): unknown {
  if (Array.isArray(fallback)) {
    if (!Array.isArray(value) || !value.length) return fallback;
    const rows = value.filter(item => item != null);
    if (!rows.length) return fallback;
    return rows.map((item, index) => normalize(
      fallback[index] ?? fallback[0],
      typeof fallback[0] === "string" ? mediaUrl(item) ?? item : item,
    ));
  }
  const base = record(fallback);
  if (base) {
    const source = record(value);
    return Object.fromEntries(Object.entries(base).map(([key, defaultValue]) => [
      key, normalize(defaultValue, source?.[key]),
    ]));
  }
  const textValue = typeof value === "string" ? value : mediaUrl(value);
  if (typeof textValue !== "string" || !textValue.trim()) return fallback;
  const text = textValue.trim();
  // All editable URLs render in URL attributes; reject executable schemes.
  if (typeof fallback === "string" && /^(\/|https?:|tel:)/.test(fallback)) {
    if (!/^(\/(?!\/)|https?:\/\/|tel:|mailto:|#)/i.test(text) || /[\u0000-\u0020\\]/.test(text)) return fallback;
  }
  // ACF may still contain the original local artwork URLs.
  return (optimizedImages as Record<string, string>)[text] ?? text;
}

function pair(source: Record<string, unknown>, uploadKey: string, urlKey: string) {
  return pickMedia(source[urlKey], source[uploadKey]);
}

function nestedFromAcf(value: unknown): unknown {
  const source = record(value);
  if (!source) return value;
  if (record(source.copy) || record(source.asset) || record(source.links)) return source;
  const industries = record(source.industries);
  const links = record(source.links);
  return {
    asset: {
      hero: pair(source, "hero", "heroUrl"),
      stone: pair(source, "stone", "stoneUrl"),
      stoneSlab: pair(source, "stoneSlab", "stoneSlabUrl"),
      beforeSlab: pair(source, "beforeSlab", "beforeSlabUrl"),
      skyVideo: pair(source, "skyVideo", "skyVideoUrl"),
      trust: source.trust,
      industries: industries && {
        orb: pair(industries, "orb", "orbUrl"),
        orbLabel: industries.orbLabel,
        orbScribble: pair(industries, "orbScribble", "orbScribbleUrl"),
        realEstate: pair(industries, "realEstate", "realEstateUrl"),
        realEstateLabel: industries.realEstateLabel,
        realEstateScribble: pair(industries, "realEstateScribble", "realEstateScribbleUrl"),
        healthcare: pair(industries, "healthcare", "healthcareUrl"),
        healthcareLabel: industries.healthcareLabel,
        healthcareScribble: pair(industries, "healthcareScribble", "healthcareScribbleUrl"),
      },
      marquee: source.marquee,
      footerMark: pair(source, "footerMark", "footerMarkUrl"),
      recycleMark: pair(source, "recycleMark", "recycleMarkUrl"),
      recycleWordmark: pair(source, "recycleWordmark", "recycleWordmarkUrl"),
      phoneIcon: pair(source, "phoneIcon", "phoneIconUrl"),
      linkedinIcon: pair(source, "linkedinIcon", "linkedinIconUrl"),
      facebookIcon: pair(source, "facebookIcon", "facebookIconUrl"),
      curveGallery: source.curveGallery,
      avatars: source.avatars,
    },
    labSlides: source.labSlides,
    stoneRevealHeadline: source.stoneRevealHeadline,
    stoneRevealCards: source.stoneRevealCards,
    caseStudies: Array.isArray(source.caseStudies)
      ? source.caseStudies.map((item) => {
          const row = record(item);
          if (!row) return item;
          // The URL field is a project link, not an image fallback.
          return { ...row, image: mediaUrl(row.image) ?? "" };
        })
      : source.caseStudies,
    metrics: source.metrics,
    faqs: source.faqs,
    navLinks: source.navLinks,
    serviceLinks: source.serviceLinks,
    copy: {
      heroTitle: source.heroTitle,
      heroTrust: source.heroTrust,
      heroDescription: source.heroDescription,
      buildTitle: source.buildTitle,
      buildDescription: source.buildDescription,
      resultsEyebrow: source.resultsEyebrow,
      resultsTitle: source.resultsTitle,
      resultsDescription: source.resultsDescription,
      labTitle: source.labTitle,
      labDescription: source.labDescription,
      casesTitle: source.casesTitle,
      casesDescription: source.casesDescription,
      casesCtaLabel: source.casesCtaLabel,
      industriesTitle: source.industriesTitle,
      industriesDescription: source.industriesDescription,
      industriesCtaLabel: source.industriesCtaLabel,
      trustedEyebrow: source.trustedEyebrow,
      trustedTitle: source.trustedTitle,
      faqEyebrow: source.faqEyebrow,
      faqTitle: source.faqTitle,
      ctaTitle: source.ctaTitle,
      ctaDescription: source.ctaDescription,
      ctaLabel: source.ctaLabel,
      address: source.address,
      phoneLabel: source.phoneLabel,
      copyright: source.copyright,
      rights: source.rights,
      privacyLabel: source.privacyLabel,
      termsLabel: source.termsLabel,
    },
    links: {
      cases: source.casesUrl ?? links?.cases,
      industries: source.industriesUrl ?? links?.industries,
      cta: source.ctaUrl ?? links?.cta,
      phone: source.phone ?? links?.phone,
      linkedin: source.linkedin ?? links?.linkedin,
      facebook: source.facebook ?? links?.facebook,
      privacy: source.privacyUrl ?? links?.privacy,
      terms: source.termsUrl ?? links?.terms,
    },
  };
}

export function normalizeAiPageContent(value: unknown): AiPageContent {
  const content = normalize(defaults, nestedFromAcf(value)) as AiPageContent;
  // Empty image defaults must still enforce the media URL safety rules.
  content.caseStudies = content.caseStudies.map((item) => ({
    ...item,
    url: /^(\/(?!\/)|https?:\/\/)/i.test(item.url) && !/[\u0000-\u0020\\]/.test(item.url)
      ? item.url
      : "",
    image: /^(\/(?!\/)|https?:\/\/)/i.test(item.image) && !/[\u0000-\u0020\\]/.test(item.image)
      ? item.image
      : "",
  }));
  return content;
}

export async function fetchAiPageContent(): Promise<AiPageContent> {
  if (!getWordPressGraphqlEndpoint()) return defaults;
  const [page, cards] = await Promise.all([fetchPageContent(), fetchStoneRevealCards()]);
  return cards === undefined ? page : normalizeAiPageContent({ ...page, stoneRevealCards: cards });
}

async function fetchStoneRevealCards(): Promise<unknown> {
  try {
    const result = await fetchWordPressGraphQL<{
      page?: { aiAndThingsPage?: { stoneRevealCards?: unknown } | null } | null;
    }>(AI_STONE_REVEAL_QUERY, { id: AI_PAGE_ID });
    if (result.errors?.length) {
      console.error("[ai-and-things] Stone Reveal query failed:", result.errors);
      return undefined;
    }
    return result.data?.page?.aiAndThingsPage?.stoneRevealCards;
  } catch (error) {
    console.error("[ai-and-things] Failed to fetch Stone Reveal cards:", error);
    return undefined;
  }
}

async function fetchPageContent(): Promise<AiPageContent> {
  try {
    const result = await fetchWordPressGraphQL<{
      page?: { aiAndThingsPage?: unknown } | null;
    }>(AI_PAGE_QUERY, { id: AI_PAGE_ID });
    if (result.errors?.length) {
      console.error("[ai-and-things] ACF query failed:", result.errors);
      return defaults;
    }
    return normalizeAiPageContent(result.data?.page?.aiAndThingsPage);
  } catch (error) {
    console.error("[ai-and-things] Failed to fetch page content:", error);
    return defaults;
  }
}
