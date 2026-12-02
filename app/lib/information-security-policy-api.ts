/**
 * WordPress WPGraphQL API for Information Security Policy page.
 * ACF group GraphQL name: informationSecurityPolicy
 * (wordpress/json/acf-information-security-policy.json)
 * CMS-only — no static fallback content.
 */

import {
  getWordPressGraphqlEndpoint,
  WORDPRESS_REVALIDATE_SECONDS,
} from "@/app/lib/wordpress-graphql";
import type {
  InformationSecurityPolicyContent,
  PolicySection,
  PolicySubsection,
} from "@/app/information-security-policy/information-security-policy-content";

export const INFORMATION_SECURITY_POLICY_PAGE_URI =
  process.env.NEXT_PUBLIC_INFORMATION_SECURITY_POLICY_PAGE_URI?.trim() || "/information-security-policy/";

type AcfImageNode = {
  node?: {
    sourceUrl?: string | null;
    mediaItemUrl?: string | null;
    altText?: string | null;
  } | null;
} | null;

type TextRow = { text?: string | null } | null;

type SubsectionNode = {
  title?: string | null;
  intro?: string | null;
  bullets?: TextRow[] | null;
} | null;

type SectionNode = {
  title?: string | null;
  body?: string | null;
  intro?: string | null;
  paragraphs?: TextRow[] | null;
  bullets?: TextRow[] | null;
  outro?: string | null;
  subsections?: SubsectionNode[] | null;
} | null;

export type InformationSecurityPolicyFields = {
  bannerTitle?: string | null;
  glowImage?: AcfImageNode;
  maskImage?: AcfImageNode;
  lastUpdated?: string | null;
  introText?: string | null;
  sections?: SectionNode[] | null;
};

type GraphQLInformationSecurityResponse = {
  data?: {
    page?: {
      title?: string | null;
      slug?: string | null;
      informationSecurityPolicy?: InformationSecurityPolicyFields | null;
    } | null;
  };
  errors?: Array<{ message: string }>;
};

const IMAGE_FIELDS = `
  node {
    sourceUrl
    mediaItemUrl
    altText
  }
`;

const INFORMATION_SECURITY_POLICY_FIELDS = `
  bannerTitle
  glowImage { ${IMAGE_FIELDS} }
  maskImage { ${IMAGE_FIELDS} }
  lastUpdated
  introText
  sections {
    title
    body
    intro
    paragraphs {
      text
    }
    bullets {
      text
    }
    outro
    subsections {
      title
      intro
      bullets {
        text
      }
    }
  }
`;

const GET_INFORMATION_SECURITY_POLICY_PAGE = `
  query GetInformationSecurityPolicyPage($id: ID!, $idType: PageIdType!) {
    page(id: $id, idType: $idType) {
      title
      slug
      informationSecurityPolicy {
        ${INFORMATION_SECURITY_POLICY_FIELDS}
      }
    }
  }
`;

function trimText(value?: string | null): string {
  return typeof value === "string" ? value.trim() : "";
}

function mediaUrl(image?: AcfImageNode): string {
  return trimText(image?.node?.sourceUrl) || trimText(image?.node?.mediaItemUrl);
}

function mediaAlt(image?: AcfImageNode): string {
  return trimText(image?.node?.altText);
}

function mapBulletRows(rows?: TextRow[] | null): string[] {
  if (!Array.isArray(rows)) return [];
  return rows.map((row) => trimText(row?.text)).filter(Boolean);
}

function mapSubsection(node: SubsectionNode): PolicySubsection | null {
  const title = trimText(node?.title);
  if (!title) return null;
  const intro = trimText(node?.intro);
  const bullets = mapBulletRows(node?.bullets);
  return {
    title,
    ...(intro ? { intro } : {}),
    ...(bullets.length ? { bullets } : {}),
  };
}

function mapSection(node: SectionNode): PolicySection | null {
  const title = trimText(node?.title);
  if (!title) return null;

  const body = trimText(node?.body);
  const intro = trimText(node?.intro);
  const outro = trimText(node?.outro);
  const paragraphs = mapBulletRows(node?.paragraphs);
  const bullets = mapBulletRows(node?.bullets);
  const children = (node?.subsections ?? [])
    .map(mapSubsection)
    .filter((item): item is PolicySubsection => !!item);

  return {
    title,
    ...(body ? { body } : {}),
    ...(intro ? { intro } : {}),
    ...(paragraphs.length ? { paragraphs } : {}),
    ...(bullets.length ? { bullets } : {}),
    ...(outro ? { outro } : {}),
    ...(children.length ? { children } : {}),
  };
}

export function normalizeInformationSecurityPolicyFields(
  fields?: InformationSecurityPolicyFields | null
): InformationSecurityPolicyContent {
  return {
    bannerTitle: trimText(fields?.bannerTitle),
    glowImage: mediaUrl(fields?.glowImage),
    glowImageAlt: mediaAlt(fields?.glowImage),
    maskImage: mediaUrl(fields?.maskImage),
    maskImageAlt: mediaAlt(fields?.maskImage),
    lastUpdated: trimText(fields?.lastUpdated),
    introText: trimText(fields?.introText),
    sections: (fields?.sections ?? [])
      .map(mapSection)
      .filter((item): item is PolicySection => !!item),
  };
}

async function fetchInformationSecurityPolicyPageById(
  id: string,
  idType: "URI" | "SLUG" | "DATABASE_ID"
): Promise<GraphQLInformationSecurityResponse> {
  const endpoint = getWordPressGraphqlEndpoint();
  if (!endpoint) {
    return {
      data: { page: null },
      errors: [{ message: "WordPress GraphQL endpoint is not configured" }],
    };
  }

  const res = await fetch(endpoint, {
    method: "POST",
    next: { revalidate: WORDPRESS_REVALIDATE_SECONDS },
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: GET_INFORMATION_SECURITY_POLICY_PAGE,
      variables: { id, idType },
    }),
  });

  if (!res.ok) {
    return {
      data: { page: null },
      errors: [{ message: `GraphQL request failed with status ${res.status}` }],
    };
  }

  return (await res.json()) as GraphQLInformationSecurityResponse;
}

const EMPTY_CONTENT: InformationSecurityPolicyContent = {
  bannerTitle: "",
  glowImage: "",
  glowImageAlt: "",
  maskImage: "",
  maskImageAlt: "",
  lastUpdated: "",
  introText: "",
  sections: [],
};

/** Fetch Information Security Policy ACF content only (no static fallback). */
export async function getInformationSecurityPolicyContent(): Promise<InformationSecurityPolicyContent> {
  try {
    const uri = INFORMATION_SECURITY_POLICY_PAGE_URI.startsWith("/")
      ? INFORMATION_SECURITY_POLICY_PAGE_URI
      : `/${INFORMATION_SECURITY_POLICY_PAGE_URI}`;

    let response = await fetchInformationSecurityPolicyPageById(uri, "URI");
    let page = response.data?.page ?? null;

    if (!page) {
      const slug = uri.replace(/^\/+|\/+$/g, "") || "information-security-policy";
      response = await fetchInformationSecurityPolicyPageById(slug, "SLUG");
      page = response.data?.page ?? null;
    }

    if (response.errors?.length) {
      console.warn(
        "[information-security-policy] GraphQL errors:",
        response.errors.map((e) => e.message).join("; ")
      );
    }

    if (!page?.informationSecurityPolicy) return EMPTY_CONTENT;
    return normalizeInformationSecurityPolicyFields(page.informationSecurityPolicy);
  } catch (error) {
    console.warn("[information-security-policy] Failed to fetch CMS content:", error);
    return EMPTY_CONTENT;
  }
}
