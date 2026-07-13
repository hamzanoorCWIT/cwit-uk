import { resolveImageUrl } from "@/app/lib/our-work-api";
import { getWordPressGraphqlEndpoint } from "@/app/lib/wordpress-graphql";

const BLOG_LISTING_POSTS_LIMIT = 100;

export const BLOG_POST_LISTING_CARD_GQL = `
  blogDetails {
    blogDetails {
      listingCardSubtitle
      listingCardTitle
      listingCardDescription
      listingCardImage {
        node {
          sourceUrl
          mediaItemUrl
          altText
        }
      }
    }
  }
`;

export const GET_BLOG_POSTS = `
  query GetBlogPosts($first: Int!) {
    posts(first: $first, where: { status: PUBLISH, orderby: { field: DATE, order: DESC } }) {
      nodes {
        databaseId
        title
        slug
        uri
        excerpt
        date
        categories {
          nodes {
            name
            slug
          }
        }
        featuredImage {
          node {
            sourceUrl
            mediaItemUrl
            altText
          }
        }
        ${BLOG_POST_LISTING_CARD_GQL.trim()}
      }
    }
  }
`;

export type BlogListingCardData = {
  listingCardSubtitle?: string | null;
  listingCardTitle?: string | null;
  listingCardDescription?: string | null;
  listingCardImage?: {
    sourceUrl?: string | null;
    mediaItemUrl?: string | null;
    node?: {
      sourceUrl?: string | null;
      mediaItemUrl?: string | null;
      altText?: string | null;
    } | null;
  } | null;
};

export type BlogPostNode = {
  databaseId?: number | null;
  title?: string | null;
  slug?: string | null;
  uri?: string | null;
  excerpt?: string | null;
  date?: string | null;
  categories?: { nodes?: Array<{ name?: string | null; slug?: string | null } | null> | null } | null;
  featuredImage?: {
    node?: {
      sourceUrl?: string | null;
      mediaItemUrl?: string | null;
      altText?: string | null;
    } | null;
  } | null;
  blogDetails?: {
    blogDetails?: BlogListingCardData | null;
  } | null;
};

export type BlogPostsResponse = {
  posts?: { nodes?: Array<BlogPostNode | null> | null } | null;
};

export type GraphQLBlogResponse = {
  data?: BlogPostsResponse;
  errors?: Array<{ message: string }>;
};

function stripHtmlToText(value: string | undefined | null): string {
  if (!value) return "";
  return value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

const GET_BLOG_POSTS_LEGACY = `
  query GetBlogPostsLegacy($first: Int!) {
    posts(first: $first, where: { status: PUBLISH, orderby: { field: DATE, order: DESC } }) {
      nodes {
        databaseId
        title
        slug
        uri
        excerpt
        date
        categories {
          nodes {
            name
            slug
          }
        }
        featuredImage {
          node {
            sourceUrl
            mediaItemUrl
            altText
          }
        }
      }
    }
  }
`;

function hasBlogListingCardSchemaError(errors: Array<{ message: string }> | undefined): boolean {
  return (
    errors?.some((error) => {
      const message = error.message.toLowerCase();
      return (
        message.includes("listingcard") ||
        message.includes("listing_card") ||
        message.includes("blogdetails")
      );
    }) ?? false
  );
}

export async function fetchBlogPosts(
  limit: number = BLOG_LISTING_POSTS_LIMIT
): Promise<GraphQLBlogResponse> {
  const first = Math.min(Math.max(1, limit), BLOG_LISTING_POSTS_LIMIT);
  const res = await fetch(getWordPressGraphqlEndpoint(), {
    method: "POST",
    cache: "no-store",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: GET_BLOG_POSTS,
      variables: { first },
    }),
  });
  const json = (await res.json()) as GraphQLBlogResponse;
  if (!hasBlogListingCardSchemaError(json.errors)) {
    return json;
  }

  const legacyRes = await fetch(getWordPressGraphqlEndpoint(), {
    method: "POST",
    cache: "no-store",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: GET_BLOG_POSTS_LEGACY,
      variables: { first },
    }),
  });
  return legacyRes.json();
}

/** Fetch latest N posts (e.g. for other pages — not used as a home page blogs fallback). */
const GET_LATEST_BLOG_POSTS = `
  query GetLatestBlogPosts($first: Int!) {
    posts(first: $first, where: { status: PUBLISH }) {
      nodes {
        databaseId
        title
        slug
        uri
        excerpt
        date
        categories {
          nodes {
            name
            slug
          }
        }
        featuredImage {
          node {
            sourceUrl
            mediaItemUrl
            altText
          }
        }
      }
    }
  }
`;

export async function fetchLatestBlogPosts(limit: number = 6): Promise<GraphQLBlogResponse> {
  const res = await fetch(getWordPressGraphqlEndpoint(), {
    method: "POST",
    cache: "no-store",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: GET_LATEST_BLOG_POSTS,
      variables: { first: Math.min(Math.max(1, limit), 24) },
    }),
  });
  return res.json();
}

export type BlogCardItem = {
  category: string;
  title: string;
  description: string;
  image?: string;
  link?: string;
  buttonText?: string;
  buttonLink?: string;
};

export type BlogDetailItem = {
  title: string;
  slug: string;
  badge?: string;
  heroImage?: string;
  excerpt?: string;
  content?: string;
  educationBackgroundImage?: string;
  industryTitle?: string;
  industryDescription?: string;
  projectTypeTitle?: string;
  projectYear?: string;
  projectInfoRows?: Array<{ title: string; detail: string }>;
  servicesTitle?: string;
  services?: string[];
  /** Stay / overview mockup image (CMS only). */
  stayImage?: string;
  stayImageAlt?: string;
  stayParagraphs?: string[];
  deliveredTitle?: string;
  deliveredDescription?: string;
  deliverables?: string[];
  performanceMetrics?: Array<{ title: string; value: string }>;
  fullWidthImage?: string;
  fullWidthImageAlt?: string;
  testimonialsTitle?: string;
  testimonials?: Array<{ text: string; rating: number }>;
};

type GraphQLBlogDetailResponse = {
  data?: {
    post?: {
      title?: string | null;
      slug?: string | null;
      excerpt?: string | null;
      content?: string | null;
      blogDetails?: {
        blogDetails?: {
          badge?: string | null;
          heroImage?: {
            node?: { sourceUrl?: string | null; mediaItemUrl?: string | null } | null;
          } | null;
          excerpt?: string | null;
          content?: string | null;
          educationBackgroundImage?: {
            node?: { sourceUrl?: string | null; mediaItemUrl?: string | null } | null;
          } | null;
          industryTitle?: string | null;
          industryDescription?: string | null;
          projectTypeTitle?: string | null;
          projectYear?: string | null;
          projectInfoRows?: Array<{
            projectType?: string | null;
            projectYearDetail?: string | null;
          } | null> | null;
          servicesTitle?: string | null;
          services?: Array<{ item?: string | null } | null> | null;
          stayImage?: {
            node?: {
              sourceUrl?: string | null;
              mediaItemUrl?: string | null;
              altText?: string | null;
            } | null;
          } | null;
          stayParagraphs?: Array<{ paragraph?: string | null } | null> | null;
          deliveredTitle?: string | null;
          deliveredDescription?: string | null;
          deliverables?: Array<{ item?: string | null } | null> | null;
          performanceMetrics?: Array<{ title?: string | null; value?: string | null } | null> | null;
          fullWidthImage?: {
            node?: { sourceUrl?: string | null; mediaItemUrl?: string | null } | null;
          } | null;
          fullWidthImageAlt?: string | null;
          testimonialsTitle?: string | null;
          testimonials?: Array<{ text?: string | null; rating?: number | null } | null> | null;
        } | null;
      } | null;
    } | null;
  };
  errors?: Array<{ message: string }>;
};

const GET_BLOG_DETAIL_BY_SLUG = `
  query GetBlogDetailBySlug($slug: ID!) {
    post(id: $slug, idType: SLUG) {
      title
      slug
      excerpt
      content
      blogDetails {
        blogDetails {
          badge
          heroImage {
            node {
              sourceUrl
              mediaItemUrl
            }
          }
          excerpt
          content
          educationBackgroundImage {
            node {
              sourceUrl
              mediaItemUrl
            }
          }
          industryTitle
          industryDescription
          projectTypeTitle
          projectYear
          projectInfoRows {
            projectType
            projectYearDetail
          }
          servicesTitle
          services {
            item
          }
          stayImage {
            node {
              sourceUrl
              mediaItemUrl
              altText
            }
          }
          stayParagraphs {
            paragraph
          }
          deliveredTitle
          deliveredDescription
          deliverables {
            item
          }
          performanceMetrics {
            title
            value
          }
          fullWidthImage {
            node {
              sourceUrl
              mediaItemUrl
            }
          }
          fullWidthImageAlt
          testimonialsTitle
          testimonials {
            text
            rating
          }
        }
      }
    }
  }
`;

function trimOrUndefined(value: string | null | undefined): string | undefined {
  const v = value?.trim();
  return v ? v : undefined;
}

function mapTextList<T extends { item?: string | null } | { paragraph?: string | null }>(
  list: Array<T | null> | null | undefined,
  key: "item" | "paragraph"
): string[] | undefined {
  const items = (list ?? [])
    .map((x) => (x ? trimOrUndefined((x as Record<string, string | null | undefined>)[key]) : undefined))
    .filter((x): x is string => Boolean(x));
  return items.length > 0 ? items : undefined;
}

export async function fetchBlogDetailBySlug(slug: string): Promise<BlogDetailItem | null> {
  const slugNorm = slug?.replace(/^\/+|\/+$/g, "").trim();
  if (!slugNorm) return null;

  const res = await fetch(getWordPressGraphqlEndpoint(), {
    method: "POST",
    cache: "no-store",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: GET_BLOG_DETAIL_BY_SLUG,
      variables: { slug: slugNorm },
    }),
  });

  const json = (await res.json()) as GraphQLBlogDetailResponse;
  const post = json.data?.post;
  if (!post?.slug) return null;
  const details = post.blogDetails?.blogDetails;

  const heroImage = resolveImageUrl(
    details?.heroImage?.node?.sourceUrl ?? details?.heroImage?.node?.mediaItemUrl ?? undefined
  );

  const educationBackgroundImage = resolveImageUrl(
    details?.educationBackgroundImage?.node?.sourceUrl ??
      details?.educationBackgroundImage?.node?.mediaItemUrl ??
      undefined
  );

  const fullWidthImage = resolveImageUrl(
    details?.fullWidthImage?.node?.sourceUrl ?? details?.fullWidthImage?.node?.mediaItemUrl ?? undefined
  );

  const stayImage = resolveImageUrl(
    details?.stayImage?.node?.sourceUrl ?? details?.stayImage?.node?.mediaItemUrl ?? undefined
  );

  const projectInfoRows = (details?.projectInfoRows ?? [])
    .filter(Boolean)
    .map((row) => ({
      title: trimOrUndefined(row?.projectType) ?? "",
      detail: trimOrUndefined(row?.projectYearDetail) ?? "",
    }))
    .filter((row) => row.title || row.detail);

  const performanceMetrics = (details?.performanceMetrics ?? [])
    .filter(Boolean)
    .map((m) => ({
      title: trimOrUndefined(m?.title) ?? "",
      value: trimOrUndefined(m?.value) ?? "",
    }))
    .filter((m) => m.title && m.value);

  const testimonials = (details?.testimonials ?? [])
    .filter(Boolean)
    .map((t) => ({
      text: trimOrUndefined(t?.text) ?? "",
      rating: typeof t?.rating === "number" ? t.rating : 0,
    }))
    .filter((t) => t.text && t.rating > 0);

  return {
    title: trimOrUndefined(post.title) ?? "",
    slug: post.slug,
    badge: trimOrUndefined(details?.badge),
    heroImage: heroImage ?? undefined,
    excerpt: trimOrUndefined(details?.excerpt) ?? trimOrUndefined(post.excerpt),
    content: trimOrUndefined(details?.content) ?? trimOrUndefined(post.content),
    educationBackgroundImage: educationBackgroundImage ?? undefined,
    industryTitle: trimOrUndefined(details?.industryTitle),
    industryDescription: trimOrUndefined(details?.industryDescription),
    projectTypeTitle: trimOrUndefined(details?.projectTypeTitle),
    projectYear: trimOrUndefined(details?.projectYear),
    projectInfoRows: projectInfoRows.length > 0 ? projectInfoRows : undefined,
    servicesTitle: trimOrUndefined(details?.servicesTitle),
    services: mapTextList(details?.services, "item"),
    stayImage: stayImage ?? undefined,
    stayImageAlt: trimOrUndefined(details?.stayImage?.node?.altText),
    stayParagraphs: mapTextList(details?.stayParagraphs, "paragraph"),
    deliveredTitle: trimOrUndefined(details?.deliveredTitle),
    deliveredDescription: trimOrUndefined(details?.deliveredDescription),
    deliverables: mapTextList(details?.deliverables, "item"),
    performanceMetrics: performanceMetrics.length > 0 ? performanceMetrics : undefined,
    fullWidthImage: fullWidthImage ?? undefined,
    fullWidthImageAlt: trimOrUndefined(details?.fullWidthImageAlt),
    testimonialsTitle: trimOrUndefined(details?.testimonialsTitle),
    testimonials: testimonials.length > 0 ? testimonials : undefined,
  };
}

// -----------------------------------------------------------------------------
// Blog Page — hero, listing headings, optional selected blogs
// -----------------------------------------------------------------------------
const BLOG_PAGE_SELECTED_POSTS_FIELDS = `
      blogSelectedPosts(first: 100) {
        nodes {
          ... on Post {
            databaseId
            title
            slug
            uri
            excerpt
            date
            categories {
              nodes {
                name
                slug
              }
            }
            featuredImage {
              node {
                sourceUrl
                mediaItemUrl
                altText
              }
            }
            ${BLOG_POST_LISTING_CARD_GQL.trim()}
          }
        }
      }
`;

const BLOG_PAGE_FIELDS_FRAGMENT = `
  fragment BlogPageFields on Page {
    blogPage {
      heroTitle
      heroDescription
      blogSectionSubtitle
      blogSectionTitle
      blogSectionDescription
      ${BLOG_PAGE_SELECTED_POSTS_FIELDS.trim()}
    }
  }
`;

const BLOG_PAGE_FIELDS_FRAGMENT_LEGACY = `
  fragment BlogPageFieldsLegacy on Page {
    blogPage {
      heroTitle
      heroDescription
      blogSectionSubtitle
      blogSectionTitle
      blogSectionDescription
    }
  }
`;

const GET_BLOG_PAGE = `
  query GetBlogPage($uri: ID!, $slug: String) {
    pageByUri: page(id: $uri, idType: URI) {
      databaseId
      ...BlogPageFields
    }
    pageBySlug: page(id: $slug, idType: SLUG) {
      databaseId
      ...BlogPageFields
    }
  }
  ${BLOG_PAGE_FIELDS_FRAGMENT}
`;

const GET_BLOG_PAGE_BY_ID = `
  query GetBlogPageById($id: ID!) {
    page(id: $id, idType: DATABASE_ID) {
      databaseId
      ...BlogPageFields
    }
  }
  ${BLOG_PAGE_FIELDS_FRAGMENT}
`;

const GET_BLOG_PAGE_LEGACY = `
  query GetBlogPageLegacy($uri: ID!, $slug: String) {
    pageByUri: page(id: $uri, idType: URI) {
      databaseId
      ...BlogPageFieldsLegacy
    }
    pageBySlug: page(id: $slug, idType: SLUG) {
      databaseId
      ...BlogPageFieldsLegacy
    }
  }
  ${BLOG_PAGE_FIELDS_FRAGMENT_LEGACY}
`;

const GET_BLOG_PAGE_BY_ID_LEGACY = `
  query GetBlogPageByIdLegacy($id: ID!) {
    page(id: $id, idType: DATABASE_ID) {
      databaseId
      ...BlogPageFieldsLegacy
    }
  }
  ${BLOG_PAGE_FIELDS_FRAGMENT_LEGACY}
`;

function hasBlogPageSelectedPostsSchemaError(errors: Array<{ message: string }> | undefined): boolean {
  return (
    errors?.some((error) => {
      const message = error.message.toLowerCase();
      return message.includes("blogselectedposts") || message.includes("blog_selected_posts");
    }) ?? false
  );
}

async function fetchBlogPageQuery(
  query: string,
  variables: Record<string, unknown>
): Promise<{
  page: BlogPageResponse["data"] extends { page?: infer P } ? P : null;
  errors?: Array<{ message: string }>;
}> {
  const res = await fetch(getWordPressGraphqlEndpoint(), {
    method: "POST",
    cache: "no-store",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
  });
  const json = (await res.json()) as {
    data?: {
      pageByUri?: BlogPageResponse["data"] extends { page?: infer P } ? P : null;
      pageBySlug?: BlogPageResponse["data"] extends { page?: infer P } ? P : null;
      page?: BlogPageResponse["data"] extends { page?: infer P } ? P : null;
    } | null;
    errors?: Array<{ message: string }>;
  };

  const page = json.data?.pageByUri ?? json.data?.pageBySlug ?? json.data?.page ?? null;
  return { page, errors: json.errors };
}

export type BlogPageData = {
  heroTitle?: string | null;
  heroDescription?: string | null;
  blogSectionSubtitle?: string | null;
  blogSectionTitle?: string | null;
  blogSectionDescription?: string | null;
  blogSelectedPosts?: {
    nodes?: Array<BlogPostNode | null> | null;
  } | null;
};

export type BlogPageResponse = {
  data?: {
    page?: {
      blogPage?: BlogPageData | null;
    } | null;
  };
  errors?: Array<{ message: string }>;
};

/** Fetch Blog page: try by URI then by SLUG (Posts page often resolves only by SLUG in WPGraphQL). */
export async function fetchBlogPage(uri: string): Promise<BlogPageResponse> {
  const normalized = uri.replace(/^\/+|\/+$/g, "") || "blogs";

  const primary = await fetchBlogPageQuery(GET_BLOG_PAGE, {
    uri: normalized,
    slug: normalized,
  });
  if (primary.page) {
    return { data: { page: primary.page }, errors: primary.errors };
  }
  if (!hasBlogPageSelectedPostsSchemaError(primary.errors)) {
    return { data: undefined, errors: primary.errors };
  }

  const legacy = await fetchBlogPageQuery(GET_BLOG_PAGE_LEGACY, {
    uri: normalized,
    slug: normalized,
  });
  return { data: legacy.page ? { page: legacy.page } : undefined, errors: legacy.errors };
}

/** Fetch Blog page by database ID (fallback for Posts pages that WPGraphQL can't resolve by slug/uri). */
export async function fetchBlogPageById(id: number): Promise<BlogPageResponse> {
  const primary = await fetchBlogPageQuery(GET_BLOG_PAGE_BY_ID, { id: String(id) });
  if (primary.page) {
    return { data: { page: primary.page }, errors: primary.errors };
  }
  if (!hasBlogPageSelectedPostsSchemaError(primary.errors)) {
    return { data: undefined, errors: primary.errors };
  }

  const legacy = await fetchBlogPageQuery(GET_BLOG_PAGE_BY_ID_LEGACY, { id: String(id) });
  return { data: legacy.page ? { page: legacy.page } : undefined, errors: legacy.errors };
}

/** Try "blogs" by slug/uri first, then "blog", then fallback to database ID 395 (Posts page). */
export async function fetchBlogPageBySlug(): Promise<BlogPageResponse> {
  const res = await fetchBlogPage("blogs");
  if (res.data?.page) return res;
  const res2 = await fetchBlogPage("blog");
  if (res2.data?.page) return res2;
  return fetchBlogPageById(395);
}

function getBlogListingCard(post: BlogPostNode | null | undefined): BlogListingCardData | null {
  return post?.blogDetails?.blogDetails ?? null;
}

/** Map a post to a listing card using Blog Details > Listing Card fields with post fallbacks. */
export function mapPostToBlogCard(post: BlogPostNode | null | undefined): BlogCardItem | null {
  if (!post?.title?.trim()) return null;

  const listingCard = getBlogListingCard(post);
  const category =
    listingCard?.listingCardSubtitle?.trim() ||
    post.categories?.nodes?.find((c) => c?.name?.trim())?.name?.trim() ||
    "";
  const title = listingCard?.listingCardTitle?.trim() || post.title.trim();
  const description =
    listingCard?.listingCardDescription?.trim() || stripHtmlToText(post.excerpt) || "";
  const image = resolveImageUrl(
    listingCard?.listingCardImage?.node?.sourceUrl ??
      listingCard?.listingCardImage?.node?.mediaItemUrl ??
      listingCard?.listingCardImage?.sourceUrl ??
      listingCard?.listingCardImage?.mediaItemUrl ??
      post.featuredImage?.node?.sourceUrl ??
      post.featuredImage?.node?.mediaItemUrl ??
      undefined
  );
  const link = post.slug?.trim()
    ? `/blogs/${post.slug.trim()}`
    : post.uri?.trim() || undefined;

  if (!title) return null;
  return { category, title, description, image, link };
}

/**
 * Blog listing page: selected blogs when chosen, otherwise all published posts.
 */
export function resolveBlogPageListing(
  blogPage: BlogPageData | null | undefined,
  allPosts: Array<BlogPostNode | null | undefined> = []
): {
  items: BlogCardItem[];
  sectionTitle: string;
  sectionSubtitle?: string;
  sectionDescription?: string;
  heroTitle: string;
  heroDescription: string;
} {
  const sectionTitle = blogPage?.blogSectionTitle?.trim() || "";
  const sectionSubtitle = blogPage?.blogSectionSubtitle?.trim() || undefined;
  const sectionDescription = blogPage?.blogSectionDescription?.trim() || undefined;
  const heroTitle = blogPage?.heroTitle?.trim() || "";
  const heroDescription = blogPage?.heroDescription?.trim() || "";

  const selectedPosts = blogPage?.blogSelectedPosts?.nodes?.filter(Boolean) ?? [];
  const items =
    selectedPosts.length > 0 ? mapPostsToBlogCards(selectedPosts) : mapPostsToBlogCards(allPosts);

  return {
    items,
    sectionTitle,
    sectionSubtitle,
    sectionDescription,
    heroTitle,
    heroDescription,
  };
}

export function mapPostsToBlogCards(
  nodes: Array<BlogPostNode | null | undefined>
): BlogCardItem[] {
  return nodes
    .map((post) => mapPostToBlogCard(post))
    .filter((item): item is BlogCardItem => Boolean(item?.title));
}
