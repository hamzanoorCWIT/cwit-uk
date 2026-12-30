/**
 * SEO / AEO / GEO data for Leading Service landing pages.
 *
 * WordPress (Yoast + the backend schema graph) is the source of truth. This
 * module only fetches it and rewrites WordPress URLs to the public frontend
 * ones: WordPress serves these pages at `/leading-services/<slug>/`, the
 * frontend serves them at the route in `LEADING_SERVICE_LANDINGS`.
 */

import { cache } from "react";
import type { Metadata } from "next";
import { LEADING_SERVICE_LANDINGS } from "@/app/lib/leading-service-landings";
import { getFrontendSiteUrl, getWordPressSiteUrl } from "@/app/lib/seo-url";
import { fetchWordPressGraphQL } from "@/app/lib/wordpress-graphql";

const WP_LEADING_SERVICES_BASE = "/leading-services/";
const WP_UPLOADS_PATH = "/wp-content/uploads/";

export type LeadingServiceSeoImage = {
  sourceUrl?: string | null;
  altText?: string | null;
  mediaDetails?: { width?: number | null; height?: number | null } | null;
};

export type LeadingServiceYoastSeo = {
  title?: string | null;
  metaDesc?: string | null;
  focuskw?: string | null;
  canonical?: string | null;
  metaRobotsNoindex?: string | null;
  metaRobotsNofollow?: string | null;
  opengraphTitle?: string | null;
  opengraphDescription?: string | null;
  opengraphType?: string | null;
  opengraphSiteName?: string | null;
  opengraphImage?: LeadingServiceSeoImage | null;
  twitterTitle?: string | null;
  twitterDescription?: string | null;
  twitterImage?: { sourceUrl?: string | null } | null;
  breadcrumbs?: Array<{ text?: string | null; url?: string | null } | null> | null;
  schema?: { raw?: string | null } | null;
};

export type LeadingServiceSeoNode = {
  databaseId?: number | null;
  slug?: string | null;
  uri?: string | null;
  modified?: string | null;
  seo?: LeadingServiceYoastSeo | null;
  leadingServiceSeo?: {
    secondaryKeywords?: string | null;
    targetAudience?: string | null;
  } | null;
  leadingServicesTemplate?: { bannerTitle?: string | null } | null;
};

export type LeadingServiceIndexEntry = {
  slug: string;
  modified?: string | null;
  title?: string | null;
  metaDesc?: string | null;
  indexable: boolean;
};

const LEADING_SERVICE_SEO_FIELDS = `
  databaseId
  slug
  uri
  modified
  seo {
    title
    metaDesc
    focuskw
    canonical
    metaRobotsNoindex
    metaRobotsNofollow
    opengraphTitle
    opengraphDescription
    opengraphType
    opengraphSiteName
    opengraphImage {
      sourceUrl
      altText
      mediaDetails {
        width
        height
      }
    }
    twitterTitle
    twitterDescription
    twitterImage {
      sourceUrl
    }
    breadcrumbs {
      text
      url
    }
    schema {
      raw
    }
  }
  leadingServiceSeo {
    secondaryKeywords
    targetAudience
  }
  leadingServicesTemplate {
    bannerTitle
  }
`;

function buildLeadingServiceSeoQuery(idType: "SLUG" | "DATABASE_ID"): string {
  return `
  query LeadingServiceSeo($id: ID!) {
    leadingService(id: $id, idType: ${idType}) {
      ${LEADING_SERVICE_SEO_FIELDS}
    }
  }
`;
}

const GET_LEADING_SERVICES_INDEX = `
  query LeadingServicesIndex {
    leadingServices(first: 100) {
      nodes {
        slug
        modified
        seo {
          title
          metaDesc
          metaRobotsNoindex
        }
      }
    }
  }
`;

function trimSlashes(value: string): string {
  return value.replace(/^\/+|\/+$/g, "").trim();
}

function stripTrailingSlash(value: string): string {
  return value.replace(/\/+$/, "");
}

/** Public frontend origin, no trailing slash. */
export function getSiteUrl(): string {
  return stripTrailingSlash(getFrontendSiteUrl());
}

/** WordPress origin the GraphQL data comes from, no trailing slash. */
export function getWpUrl(): string {
  return stripTrailingSlash(getWordPressSiteUrl());
}

/**
 * Frontend route of a Leading Service, e.g. "/mobile-app".
 * No trailing slash: Next.js redirects "/mobile-app/" to "/mobile-app", and the
 * canonical must be the URL that actually answers 200.
 */
export function leadingServiceRoutePath(slug: string): string {
  const normalized = trimSlashes(slug);
  const configured = trimSlashes(LEADING_SERVICE_LANDINGS[normalized]?.path || "");
  return `/${configured || normalized}`;
}

/** Canonical public URL of a Leading Service page. */
export function leadingServiceCanonicalUrl(slug: string): string {
  return `${getSiteUrl()}${leadingServiceRoutePath(slug)}`;
}

function isUploadUrl(url: string): boolean {
  return url.includes(WP_UPLOADS_PATH);
}

/**
 * Rewrites a WordPress URL to its public frontend URL:
 * the origin becomes `SITE_URL`, and `/leading-services/<slug>/` becomes the
 * frontend route for that slug. Media files under `/wp-content/uploads/` are
 * left where they are actually served from.
 */
export function toFrontendUrl(url: string | null | undefined): string {
  const value = url?.trim() || "";
  if (!value) return "";
  if (isUploadUrl(value)) return value;

  const wpUrl = getWpUrl();
  const siteUrl = getSiteUrl();

  let path: string;
  if (value === wpUrl || value.startsWith(`${wpUrl}/`)) {
    path = value.slice(wpUrl.length) || "/";
  } else if (value.startsWith("/")) {
    path = value;
  } else {
    return value;
  }

  const match = path.match(/^\/leading-services\/([^/?#]+)\/?(.*)$/);
  if (match) {
    return `${siteUrl}${leadingServiceRoutePath(match[1])}${match[2] || ""}`;
  }

  return `${siteUrl}${path}`;
}

function replaceAll(source: string, search: string, replacement: string): string {
  return search ? source.split(search).join(replacement) : source;
}

/**
 * Prepares the backend JSON-LD graph (`seo.schema.raw`) for output.
 *
 * Works on the raw JSON string so every `@id` stays consistent with the URLs
 * that reference it: the WordPress page URL becomes the canonical URL, any
 * other Leading Service URL becomes its frontend route, and the remaining
 * WordPress origin becomes `SITE_URL`. Upload URLs are kept. The graph content
 * itself is not edited. Returns null when there is no usable graph.
 */
export function buildLeadingServiceJsonLd(
  raw: string | null | undefined,
  slug: string,
): string | null {
  const source = raw?.trim();
  if (!source) return null;

  try {
    JSON.parse(source);
  } catch {
    console.error(`[leading-service-seo:${slug}] seo.schema.raw is not valid JSON`);
    return null;
  }

  const wpUrl = getWpUrl();
  const siteUrl = getSiteUrl();
  const canonicalUrl = leadingServiceCanonicalUrl(slug);

  // JSON may carry URLs plain or with escaped slashes ("https:\/\/…").
  const rewrite = (input: string, escapeSlashes: boolean): string => {
    const enc = (value: string) =>
      escapeSlashes ? value.replace(/\//g, "\\/") : value;
    const uploadsToken = "\u0000WP_UPLOADS\u0000";

    let output = replaceAll(
      input,
      enc(`${wpUrl}${WP_UPLOADS_PATH}`),
      uploadsToken,
    );
    output = replaceAll(
      output,
      enc(`${wpUrl}${WP_LEADING_SERVICES_BASE}${trimSlashes(slug)}/`),
      enc(canonicalUrl),
    );
    for (const otherSlug of Object.keys(LEADING_SERVICE_LANDINGS)) {
      output = replaceAll(
        output,
        enc(`${wpUrl}${WP_LEADING_SERVICES_BASE}${otherSlug}/`),
        enc(leadingServiceCanonicalUrl(otherSlug)),
      );
    }
    output = replaceAll(output, enc(wpUrl), enc(siteUrl));
    return replaceAll(output, uploadsToken, enc(`${wpUrl}${WP_UPLOADS_PATH}`));
  };

  const rewritten = rewrite(rewrite(source, false), true);

  try {
    // Re-serialise compactly; `<` is escaped so the JSON cannot close the script tag.
    return JSON.stringify(JSON.parse(rewritten)).replace(/</g, "\\u003c");
  } catch {
    console.error(`[leading-service-seo:${slug}] JSON-LD invalid after URL rewrite`);
    return null;
  }
}

async function querySeoNode(
  id: string,
  idType: "SLUG" | "DATABASE_ID",
): Promise<LeadingServiceSeoNode | null> {
  const response = await fetchWordPressGraphQL<{
    leadingService?: LeadingServiceSeoNode | null;
  }>(buildLeadingServiceSeoQuery(idType), { id });

  if (response.errors?.length) {
    console.error(
      `[leading-service-seo:${idType}:${id}] WPGraphQL errors:`,
      response.errors.map((error) => error.message).join("; "),
    );
  }

  return response.data?.leadingService ?? null;
}

/**
 * SEO node for a landing route. The WordPress slug equals the frontend route
 * slug; a configured database id is only used when the slug finds nothing.
 * Cached per render, so `generateMetadata` and the page share one request.
 */
export const fetchLeadingServiceSeo = cache(
  async (
    routeSlug: string,
    databaseId?: string | null,
  ): Promise<LeadingServiceSeoNode | null> => {
    const slug = trimSlashes(routeSlug);

    try {
      if (slug) {
        const bySlug = await querySeoNode(slug, "SLUG");
        if (bySlug) return bySlug;
      }

      const id = String(databaseId || "").trim();
      if (id) {
        const byId = await querySeoNode(id, "DATABASE_ID");
        if (byId) return byId;
      }
    } catch (error) {
      console.error(`[leading-service-seo:${slug}] Failed to fetch SEO:`, error);
    }

    return null;
  },
);

function robotsFromYoast(seo: LeadingServiceYoastSeo): Metadata["robots"] {
  const noindex = seo.metaRobotsNoindex?.trim().toLowerCase() === "noindex";
  const nofollow = seo.metaRobotsNofollow?.trim().toLowerCase() === "nofollow";
  return { index: !noindex, follow: !nofollow };
}

/**
 * `<head>` metadata for a Leading Service page, straight from Yoast.
 * With no `seo` object the banner title is used as the title and no
 * description is rendered, so the page never fails on missing SEO data.
 */
export function buildLeadingServiceMetadata(
  routeSlug: string,
  node: LeadingServiceSeoNode | null,
): Metadata {
  const canonicalUrl = leadingServiceCanonicalUrl(routeSlug);
  const seo = node?.seo ?? null;

  const bannerTitle = node?.leadingServicesTemplate?.bannerTitle?.trim() || "";
  const title = seo?.title?.trim() || bannerTitle || undefined;
  const description = seo?.metaDesc?.trim() || undefined;

  const ogImageUrl = seo?.opengraphImage?.sourceUrl?.trim() || "";
  const ogImage = ogImageUrl
    ? {
        url: ogImageUrl,
        ...(seo?.opengraphImage?.altText?.trim()
          ? { alt: seo.opengraphImage.altText.trim() }
          : {}),
        ...(seo?.opengraphImage?.mediaDetails?.width
          ? { width: seo.opengraphImage.mediaDetails.width }
          : {}),
        ...(seo?.opengraphImage?.mediaDetails?.height
          ? { height: seo.opengraphImage.mediaDetails.height }
          : {}),
      }
    : null;
  const twitterImageUrl = seo?.twitterImage?.sourceUrl?.trim() || ogImageUrl;

  const ogTitle = seo?.opengraphTitle?.trim() || title;
  const ogDescription = seo?.opengraphDescription?.trim() || description;
  const twitterTitle = seo?.twitterTitle?.trim() || title;
  const twitterDescription = seo?.twitterDescription?.trim() || description;

  return {
    // `absolute` stops any layout title template from appending the site name again.
    ...(title ? { title: { absolute: title } } : {}),
    ...(description ? { description } : {}),
    alternates: { canonical: canonicalUrl },
    ...(seo ? { robots: robotsFromYoast(seo) } : {}),
    openGraph: {
      type: "website",
      url: canonicalUrl,
      locale: "en_GB",
      ...(ogTitle ? { title: ogTitle } : {}),
      ...(ogDescription ? { description: ogDescription } : {}),
      ...(seo?.opengraphSiteName?.trim()
        ? { siteName: seo.opengraphSiteName.trim() }
        : {}),
      ...(ogImage ? { images: [ogImage] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      ...(twitterTitle ? { title: twitterTitle } : {}),
      ...(twitterDescription ? { description: twitterDescription } : {}),
      ...(twitterImageUrl ? { images: [twitterImageUrl] } : {}),
    },
  };
}

/** All Leading Service pages, for the sitemap and llms.txt. */
export async function fetchLeadingServicesIndex(): Promise<LeadingServiceIndexEntry[]> {
  try {
    const response = await fetchWordPressGraphQL<{
      leadingServices?: {
        nodes?: Array<{
          slug?: string | null;
          modified?: string | null;
          seo?: {
            title?: string | null;
            metaDesc?: string | null;
            metaRobotsNoindex?: string | null;
          } | null;
        } | null> | null;
      } | null;
    }>(GET_LEADING_SERVICES_INDEX);

    if (response.errors?.length) {
      console.error(
        "[leading-service-seo:index] WPGraphQL errors:",
        response.errors.map((error) => error.message).join("; "),
      );
    }

    return (response.data?.leadingServices?.nodes ?? [])
      .map((node): LeadingServiceIndexEntry | null => {
        const slug = trimSlashes(node?.slug || "");
        if (!slug) return null;
        return {
          slug,
          modified: node?.modified ?? null,
          title: node?.seo?.title?.trim() || null,
          metaDesc: node?.seo?.metaDesc?.trim() || null,
          indexable:
            node?.seo?.metaRobotsNoindex?.trim().toLowerCase() !== "noindex",
        };
      })
      .filter((entry): entry is LeadingServiceIndexEntry => entry != null);
  } catch (error) {
    console.error("[leading-service-seo:index] Failed to fetch index:", error);
    return [];
  }
}

/** WordPress `modified` is site-local time without an offset; treat it as UTC. */
export function parseWpModified(value: string | null | undefined): Date | undefined {
  const raw = value?.trim();
  if (!raw) return undefined;
  const date = new Date(/[zZ]|[+-]\d{2}:?\d{2}$/.test(raw) ? raw : `${raw}Z`);
  return Number.isNaN(date.getTime()) ? undefined : date;
}
