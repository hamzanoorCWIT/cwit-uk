/**
 * WordPress WPGraphQL API for About Us page.
 * ACF group GraphQL name: aboutUsPage
 * (see wordpress/acf-json/acf-export-2026-07-17-about-us.json)
 */

import {
  getWordPressGraphqlEndpoint,
  WORDPRESS_REVALIDATE_SECONDS,
} from "@/app/lib/wordpress-graphql";

export const ABOUT_US_PAGE_URI =
  process.env.NEXT_PUBLIC_ABOUT_US_PAGE_URI?.trim() || "/about-us/";

export type AcfImageNode = {
  node?: {
    sourceUrl?: string | null;
    mediaItemUrl?: string | null;
    altText?: string | null;
  } | null;
} | null;

export type AboutShowcaseCardNode = {
  cardType?: string | string[] | null;
  title?: string | null;
  subtitle?: string | null;
  description?: string | null;
  image?: AcfImageNode;
  backgroundClass?: string | null;
  textColorClass?: string | null;
} | null;

export type AboutPrincipleNode = {
  principleTitle?: string | null;
  principleDescription?: string | null;
} | null;

export type AboutTestimonialNode = {
  testimonialImage?: AcfImageNode;
  testimonialQuote?: string | null;
  testimonialAuthor?: string | null;
  testimonialRole?: string | null;
  testimonialCompany?: string | null;
  highlightCompany?: boolean | null;
} | null;

export type AboutClientLogoNode = {
  logoImage?: AcfImageNode;
  logoName?: string | null;
} | null;

export type AboutFaqNode = {
  faqTitle?: string | null;
  faqContent?: string | null;
} | null;

export type AboutContentSource = "from_home" | "custom";

export type AboutUsPageFields = {
  aboutHeroTitle?: string | null;
  aboutHeroSubtitle?: string | null;
  aboutHeroBackgroundImage?: AcfImageNode;
  aboutStoryTitle?: string | null;
  aboutStoryLead?: string | null;
  aboutStoryBody?: string | null;
  aboutVisionTitle?: string | null;
  aboutVisionText?: string | null;
  aboutMissionTitle?: string | null;
  aboutMissionText?: string | null;
  aboutShowcaseLogoImage?: AcfImageNode;
  aboutShowcaseCards?: AboutShowcaseCardNode[] | null;
  aboutPrinciplesTitle?: string | null;
  aboutPrinciples?: AboutPrincipleNode[] | null;
  aboutTestimonialsSource?: AboutContentSource | string | null;
  aboutTestimonials?: AboutTestimonialNode[] | null;
  aboutClientLogosSource?: AboutContentSource | string | null;
  aboutClientLogos?: AboutClientLogoNode[] | null;
  aboutFaqTitle?: string | null;
  aboutFaqs?: AboutFaqNode[] | null;
};

export type GraphQLAboutUsResponse = {
  data?: {
    page?: {
      title?: string | null;
      slug?: string | null;
      aboutUsPage?: AboutUsPageFields | null;
    } | null;
  };
  errors?: Array<{ message: string }>;
};

const ABOUT_US_PAGE_FIELDS = `
  aboutHeroTitle
  aboutHeroSubtitle
  aboutHeroBackgroundImage {
    node {
      sourceUrl
      mediaItemUrl
      altText
    }
  }
  aboutStoryTitle
  aboutStoryLead
  aboutStoryBody
  aboutVisionTitle
  aboutVisionText
  aboutMissionTitle
  aboutMissionText
  aboutShowcaseLogoImage {
    node {
      sourceUrl
      mediaItemUrl
      altText
    }
  }
  aboutShowcaseCards {
    cardType
    title
    subtitle
    description
    image {
      node {
        sourceUrl
        mediaItemUrl
        altText
      }
    }
    backgroundClass
    textColorClass
  }
  aboutPrinciplesTitle
  aboutPrinciples {
    principleTitle
    principleDescription
  }
  aboutTestimonialsSource
  aboutTestimonials {
    testimonialImage {
      node {
        sourceUrl
        mediaItemUrl
        altText
      }
    }
    testimonialQuote
    testimonialAuthor
    testimonialRole
    testimonialCompany
    highlightCompany
  }
  aboutClientLogosSource
  aboutClientLogos {
    logoImage {
      node {
        sourceUrl
        mediaItemUrl
        altText
      }
    }
    logoName
  }
`;

/** FAQs tab — kept separate so it can be dropped if the CMS has not been re-imported yet. */
const ABOUT_US_FAQ_FIELDS = `
  aboutFaqTitle
  aboutFaqs {
    faqTitle
    faqContent
  }
`;

type AboutUsQueryOmit = { sourceFields?: boolean; faqFields?: boolean };

function buildAboutUsPageQuery(omit: AboutUsQueryOmit = {}): string {
  const baseFields = omit.sourceFields
    ? ABOUT_US_PAGE_FIELDS.replace(/^\s*aboutTestimonialsSource\n/m, "").replace(
        /^\s*aboutClientLogosSource\n/m,
        ""
      )
    : ABOUT_US_PAGE_FIELDS;

  return `
  query GetAboutUsPage($id: ID!, $idType: PageIdType!) {
    page(id: $id, idType: $idType) {
      title
      slug
      aboutUsPage {
        ${baseFields}
        ${omit.faqFields ? "" : ABOUT_US_FAQ_FIELDS}
      }
    }
  }
`;
}

/** Newer fields the WPGraphQL schema rejects until the ACF JSON is re-imported. */
function getMissingFieldOmit(errors?: Array<{ message: string }>): AboutUsQueryOmit | null {
  const messages = (errors ?? []).map((e) => String(e?.message || ""));
  const sourceFields = messages.some((m) =>
    /aboutTestimonialsSource|aboutClientLogosSource/i.test(m)
  );
  const faqFields = messages.some((m) => /aboutFaqTitle|aboutFaqs/i.test(m));
  return sourceFields || faqFields ? { sourceFields, faqFields } : null;
}

async function fetchAboutUsPageById(
  id: string,
  idType: "URI" | "SLUG" | "DATABASE_ID"
): Promise<GraphQLAboutUsResponse> {
  const endpoint = getWordPressGraphqlEndpoint();
  if (!endpoint) {
    return { data: { page: null }, errors: [{ message: "WordPress GraphQL endpoint is not configured" }] };
  }

  const res = await fetch(endpoint, {
    method: "POST",
    next: { revalidate: WORDPRESS_REVALIDATE_SECONDS },
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: buildAboutUsPageQuery(),
      variables: { id, idType },
    }),
  });

  if (!res.ok) {
    throw new Error(`About Us GraphQL request failed with status ${res.status}`);
  }

  const json = (await res.json()) as GraphQLAboutUsResponse;
  const omit = getMissingFieldOmit(json.errors);
  if (!omit) {
    return json;
  }

  const legacyRes = await fetch(endpoint, {
    method: "POST",
    next: { revalidate: WORDPRESS_REVALIDATE_SECONDS },
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: buildAboutUsPageQuery(omit),
      variables: { id, idType },
    }),
  });

  if (!legacyRes.ok) {
    return json;
  }

  return (await legacyRes.json()) as GraphQLAboutUsResponse;
}

/** Try URI, then slug `about-us`. */
export async function fetchAboutUsPage(): Promise<GraphQLAboutUsResponse> {
  const uri = ABOUT_US_PAGE_URI.startsWith("/")
    ? ABOUT_US_PAGE_URI
    : `/${ABOUT_US_PAGE_URI}`;

  const byUri = await fetchAboutUsPageById(uri, "URI");
  if (byUri.data?.page?.aboutUsPage) return byUri;

  const bySlug = await fetchAboutUsPageById("about-us", "SLUG");
  if (bySlug.data?.page?.aboutUsPage) return bySlug;

  return byUri.errors?.length ? byUri : bySlug;
}

export function getAboutUsPageFields(
  response: GraphQLAboutUsResponse
): AboutUsPageFields | null {
  return response.data?.page?.aboutUsPage ?? null;
}
