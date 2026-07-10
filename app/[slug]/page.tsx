import type { Metadata } from "next";
import { redirect, notFound } from "next/navigation";
import HeroBanner from "@/app/components/ui/HeroBanner";
import JsonLdScript from "@/app/components/seo/JsonLdScript";
import { fetchPortfolioBySlug } from "@/app/lib/our-work-api";
import { fetchWpPageBySlug } from "@/app/lib/wp-page-api";
import { fetchSeoByUri } from "@/app/lib/home-seo-api";
import { getJsonLdScriptContent, yoastSeoToMetadata } from "@/app/lib/yoast-metadata";
import { sanitizeCmsHtml } from "@/app/lib/sanitize-cms-html";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type PageProps = {
  params: Promise<{ slug: string }>;
};

function normalizeSlug(slug: string | undefined): string {
  return slug?.replace(/^\/+|\/+$/g, "").trim() ?? "";
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const slugNorm = normalizeSlug((await params).slug);
  if (!slugNorm) return {};

  const page = await fetchWpPageBySlug(slugNorm);
  if (!page) return {};

  try {
    const seo = await fetchSeoByUri(slugNorm);
    return yoastSeoToMetadata(seo);
  } catch {
    return { title: page.title?.trim() || undefined };
  }
}

/** Root /[slug]: WordPress pages first; legacy portfolio URLs redirect to /our-work/[slug]. */
export default async function RootSlugPage({ params }: PageProps) {
  const slugNorm = normalizeSlug((await params).slug);
  if (!slugNorm) {
    redirect("/our-work");
  }

  const wpPage = await fetchWpPageBySlug(slugNorm);
  if (wpPage) {
    let jsonLd: string | null = null;
    try {
      const seo = await fetchSeoByUri(slugNorm);
      jsonLd = getJsonLdScriptContent(seo);
    } catch {
      jsonLd = null;
    }

    const title = wpPage.title?.trim() || slugNorm;
    const contentHtml = wpPage.content?.trim();

    return (
      <main className="min-h-screen relative bg-black">
        {jsonLd ? <JsonLdScript content={jsonLd} /> : null}
        <HeroBanner title={title} minHeight="60vh" />
        {contentHtml ? (
          <section className="relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 max-w-[900px]">
            <div
              className="prose prose-invert prose-lg max-w-none text-white/90 [&_a]:text-[#0DFCC1] [&_a]:underline [&_img]:rounded-lg"
              dangerouslySetInnerHTML={{ __html: sanitizeCmsHtml(contentHtml, { rich: true }) }}
            />
          </section>
        ) : null}
      </main>
    );
  }

  const portfolioRes = await fetchPortfolioBySlug(slugNorm);
  if (portfolioRes.data?.portfolio) {
    redirect(`/our-work/${slugNorm}`);
  }

  notFound();
}
