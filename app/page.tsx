import type { Metadata } from "next";
import Hero from "@/app/components/sections/Hero";
import Showcase from "@/app/components/sections/Showcase";
import FigmaHomeOffers from "@/app/components/sections/FigmaHomeOffers";
import Studios from "@/app/components/sections/Studios";
import FigmaHomeOurWork from "@/app/components/sections/FigmaHomeOurWork";
import GenAI from "@/app/components/sections/GenAI";
import Blogs from "@/app/components/sections/blogs";
import Accordion from "@/app/components/sections/Accordion";import JsonLdScript from "@/app/components/seo/JsonLdScript";
import { fetchHomePage, getHomePageFields } from "@/app/lib/home-api";
import { fetchHomeSeo } from "@/app/lib/home-seo-api";
import { getJsonLdScriptContent, yoastSeoToMetadata } from "@/app/lib/yoast-metadata";
import {
  normalizeHero,
  normalizeShowcase,
  normalizeStudios,
  normalizeGenai,
  normalizeAccordion,  normalizeBlogs,
  normalizeOurWork,
} from "@/app/lib/home-normalize";
import styles from "./home-page.module.css";
import { SECTION_HEADING_CLASS } from "@/app/components/sections/section-heading";

const figmaSectionHeading = SECTION_HEADING_CLASS;

const HOME_SHOWCASE_DESCRIPTION =
  "ClearWave, one of the best agencies in Dubai, we design and develop websites, e-commerce platforms, and digital experiences in Dubai that are crafted to captivate, built to perform, and ready to grow.";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  try {
    const seo = await fetchHomeSeo();
    return yoastSeoToMetadata(seo);
  } catch {
    return {};
  }
}

export default async function Home() {
  let jsonLd: string | null = null;
  try {
    const seo = await fetchHomeSeo();
    jsonLd = getJsonLdScriptContent(seo);
  } catch {
    jsonLd = null;
  }

  let fields: ReturnType<typeof getHomePageFields> = null;

  try {
    const response = await fetchHomePage();
    fields = response.data ? getHomePageFields(response.data) : null;
  } catch {
    fields = null;
  }

  let heroProps: ReturnType<typeof normalizeHero>;
  let showcaseProps: ReturnType<typeof normalizeShowcase>;
  let studiosProps: ReturnType<typeof normalizeStudios>;
  let genaiProps: ReturnType<typeof normalizeGenai>;
  let ourWorkProps: ReturnType<typeof normalizeOurWork>;  let blogsProps: ReturnType<typeof normalizeBlogs>;
  let accordionProps: ReturnType<typeof normalizeAccordion>;

  try {
    const f = fields ?? null;
    heroProps = normalizeHero(f);
    showcaseProps = normalizeShowcase(f);
    studiosProps = normalizeStudios(f);
    genaiProps = normalizeGenai(f);
    ourWorkProps = normalizeOurWork(f);
    blogsProps = normalizeBlogs(f);
    accordionProps = normalizeAccordion(f);
  } catch {
    const f = null;
    heroProps = normalizeHero(f);
    showcaseProps = normalizeShowcase(f);
    studiosProps = normalizeStudios(f);
    genaiProps = normalizeGenai(f);
    ourWorkProps = normalizeOurWork(f);
    blogsProps = normalizeBlogs(f);
    accordionProps = normalizeAccordion(f);
  }

  return (
    <main className="min-h-screen">
      {jsonLd ? <JsonLdScript content={jsonLd} /> : null}
      <Hero {...heroProps} />
      {(showcaseProps.headline?.trim() ||
        showcaseProps.cards?.length ||
        showcaseProps.beforeImageSrc?.trim() ||
        showcaseProps.logoImageSrc?.trim()) && (
          <Showcase
            {...showcaseProps}
            figmaLayout
            description={showcaseProps.description?.trim() || HOME_SHOWCASE_DESCRIPTION}
          />
        )}
      {studiosProps.studios.length > 0 && <Studios {...studiosProps} />}
      <FigmaHomeOffers />
      {(genaiProps.heading || genaiProps.paragraph || genaiProps.videoSrc) && (
        <GenAI {...genaiProps} />
      )}
      {ourWorkProps.items?.length ? <FigmaHomeOurWork {...ourWorkProps} /> : null}
      {blogsProps.items.length > 0 ? (        <Blogs {...blogsProps} isCarousel figmaLayout className={styles.blogs} />
      ) : null}
      {accordionProps.items?.length ? (
        <Accordion
          {...accordionProps}
          className={styles.faq}
          titleClassName={`${figmaSectionHeading} mb-8 sm:mb-10 md:mb-12 lg:mb-14 text-white`}
        />
      ) : null}
    </main>
  );
}