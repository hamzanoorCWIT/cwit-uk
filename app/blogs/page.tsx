import type { Metadata } from "next";
import Blogs from "@/app/components/sections/blogs";
import Accordion from "@/app/components/sections/Accordion";
import JsonLdScript from "@/app/components/seo/JsonLdScript";
import {
  type BlogCardItem,
  fetchBlogPageBySlug,
  fetchBlogPosts,
  mapPostsToBlogCards,
  resolveBlogPageListing,
} from "@/app/lib/blog-api";
import {
  BLOGS_POSTS_PAGE_DATABASE_ID,
  fetchSeoByPageId,
  type YoastSeo,
} from "@/app/lib/home-seo-api";
import { getJsonLdScriptContent, yoastSeoToMetadata } from "@/app/lib/yoast-metadata";
import { getFrontendSiteUrl } from "@/app/lib/seo-url";

const BLOGS_FRONTEND_PATH = "/blogs/";

export const dynamic = "force-dynamic";
export const revalidate = 0;

function applyBlogsSeoFallbacks(seo: YoastSeo | null): YoastSeo | null {
  if (!seo) return null;

  const fallbackUrl = `${getFrontendSiteUrl().replace(/\/+$/, "")}${BLOGS_FRONTEND_PATH}`;

  return {
    ...seo,
    canonical: seo.canonical?.trim() || fallbackUrl,
    opengraphUrl: seo.opengraphUrl?.trim() || fallbackUrl,
  };
}

async function fetchBlogsPageSeo(): Promise<YoastSeo | null> {
  try {
    const seo = await fetchSeoByPageId(BLOGS_POSTS_PAGE_DATABASE_ID);
    return applyBlogsSeoFallbacks(seo);
  } catch {
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  try {
    const seo = await fetchBlogsPageSeo();
    return yoastSeoToMetadata(seo);
  } catch {
    return {};
  }
}

export default async function BlogPage() {
  let jsonLd: string | null = null;
  try {
    const seo = await fetchBlogsPageSeo();
    jsonLd = getJsonLdScriptContent(seo);
  } catch {
    jsonLd = null;
  }

  let blogPageData = null;
  try {
    const pageRes = await fetchBlogPageBySlug();
    blogPageData = pageRes.data?.page?.blogPage ?? null;
  } catch {
    blogPageData = null;
  }

  let postItems: BlogCardItem[] = [];
  try {
    const postsRes = await fetchBlogPosts();
    postItems = mapPostsToBlogCards(postsRes.data?.posts?.nodes ?? []);
  } catch {
    postItems = [];
  }

  const listing = resolveBlogPageListing(blogPageData, postItems);
  return (
    <main className="min-h-screen">
      {jsonLd ? <JsonLdScript content={jsonLd} /> : null}
      {/* <DigitalExperienceBanner
        title={<>{listing.heroTitle}</>}
        description={listing.heroDescription || undefined}
      /> */}
      <Blogs
        sectionSubtitle={listing.sectionSubtitle}
        sectionTitle={listing.sectionTitle}
        sectionDescription={listing.sectionDescription}
        items={listing.items}
      />
      <Accordion />
    </main>
  );
}
