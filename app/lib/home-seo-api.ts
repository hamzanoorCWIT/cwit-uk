import { cache } from "react";
import { fetchWordPressGraphQL } from "@/app/lib/wordpress-graphql";

export type YoastSeoImage = {
  sourceUrl?: string | null;
  altText?: string | null;
};

export type YoastSeo = {
  title?: string | null;
  metaDesc?: string | null;
  canonical?: string | null;
  metaRobotsNoindex?: boolean | string | null;
  metaRobotsNofollow?: boolean | string | null;
  opengraphTitle?: string | null;
  opengraphDescription?: string | null;
  opengraphUrl?: string | null;
  opengraphSiteName?: string | null;
  opengraphImage?: YoastSeoImage | null;
  twitterTitle?: string | null;
  twitterDescription?: string | null;
  twitterImage?: YoastSeoImage | null;
  schema?: { raw?: string | null } | null;
};

type SeoByUriQueryData = {
  nodeByUri?: {
    seo?: YoastSeo | null;
  } | null;
};

type SeoByPageIdQueryData = {
  page?: {
    seo?: YoastSeo | null;
  } | null;
};

export const BLOGS_POSTS_PAGE_DATABASE_ID = "395";

const SEO_FIELDS = `
  title
  metaDesc
  canonical
  metaRobotsNoindex
  metaRobotsNofollow
  opengraphTitle
  opengraphDescription
  opengraphUrl
  opengraphSiteName
  opengraphImage {
    sourceUrl
    altText
  }
  twitterTitle
  twitterDescription
  twitterImage {
    sourceUrl
    altText
  }
  schema {
    raw
  }
`;

const GET_SEO_BY_URI = `
  query GetSeoByUri($uri: String!) {
    nodeByUri(uri: $uri) {
      ... on Page {
        seo {
          ${SEO_FIELDS}
        }
      }
    }
  }
`;

const GET_SEO_BY_PAGE_ID = `
  query GetPageSeoByDatabaseId($id: ID!) {
    page(id: $id, idType: DATABASE_ID) {
      databaseId
      title
      slug
      seo {
        ${SEO_FIELDS}
      }
    }
  }
`;

export const fetchSeoByUri = cache(async (uri: string): Promise<YoastSeo | null> => {
  try {
    const response = await fetchWordPressGraphQL<SeoByUriQueryData>(GET_SEO_BY_URI, {
      uri,
    });

    if (response.errors?.length) {
      return null;
    }

    return response.data?.nodeByUri?.seo ?? null;
  } catch {
    return null;
  }
});

export const fetchSeoByPageId = cache(
  async (id: string | number): Promise<YoastSeo | null> => {
    try {
      const response = await fetchWordPressGraphQL<SeoByPageIdQueryData>(
        GET_SEO_BY_PAGE_ID,
        { id: String(id) }
      );

      if (response.errors?.length) {
        return null;
      }

      return response.data?.page?.seo ?? null;
    } catch {
      return null;
    }
  }
);

export async function fetchHomeSeo(): Promise<YoastSeo | null> {
  return fetchSeoByUri("/");
}
