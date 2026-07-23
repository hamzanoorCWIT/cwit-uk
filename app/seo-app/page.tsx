import Accordion, {
  type AccordionItem,
} from "@/app/components/sections/Accordion";
import AppFigmaSections from "@/app/components/sections/AppFigmaSections";
import ProjectContactForm from "@/app/components/sections/ProjectContactForm";
import { fetchDefaultContactFormProps } from "@/app/lib/contact-api";
import PageBanner from "@/app/components/ui/PageBanner";
import { fetchAboutProofContent } from "@/app/lib/about-proof";
import { seoAppFigmaContent } from "./seo-app-content";

import { buildStaticPageMetadata } from "@/app/lib/static-page-metadata";
import LandingOurWork from "@/app/components/sections/LandingOurWork";
import JsonLdScript from "@/app/components/seo/JsonLdScript";
import { buildLandingPageJsonLd } from "@/app/lib/landing-aeo";

export const revalidate = 3600;

export const metadata = buildStaticPageMetadata({
  path: "/seo-app/",
  title: "SEO Agency in Saudi Arabia | CWIT",
  description: "Grow your revenue with CWIT, a results-driven SEO agency in Saudi Arabia offering technical SEO, content, and search strategies that rank and convert.",
});

const seoAppFaqItems: AccordionItem[] = [
  {
    id: 1,
    title: "How long does SEO take to show results?",
    content:
      "Most campaigns start showing meaningful movement within a few months, depending on competition, site health, and content readiness. We set clear milestones so you can track progress along the way.",
  },
  {
    id: 2,
    title: "Do you offer local SEO for businesses in Saudi Arabia?",
    content:
      "Yes. We optimize Google Business Profiles, local landing pages, citations, and location-focused content to help brands rank for city and region-specific searches.",
  },
  {
    id: 3,
    title: "What is included in your SEO services?",
    content:
      "Our work typically covers technical SEO, on-page optimization, content strategy, off-page authority building, competitor analysis, and monthly performance reporting.",
  },
  {
    id: 4,
    title: "Can you improve SEO for an existing website?",
    content:
      "Yes. We audit your current site, fix technical and content issues, and build a prioritized roadmap that improves rankings without unnecessary redesign work.",
  },
  {
    id: 5,
    title: "Do you work with Arabic and English SEO campaigns?",
    content:
      "Yes. We plan and execute multilingual SEO strategies, including Arabic and English keyword research, content structure, and hreflang considerations where needed.",
  },
  {
    id: 6,
    title: "How do you measure SEO success?",
    content:
      "We track organic traffic, keyword rankings, conversions, and revenue-influencing metrics, then report them in a clear dashboard so ROI is easy to understand.",
  },
];

export default async function SeoAppPage() {
  const { testimonials, clientLogos } =
    await fetchAboutProofContent("seo-app");
  const contactForm = await fetchDefaultContactFormProps();

  const jsonLd = buildLandingPageJsonLd({
    path: "/seo-app/",
    pageTitle: "SEO",
    faqs: seoAppFaqItems,
  });

  return (
    <main className="relative min-h-screen bg-black">
      {jsonLd ? <JsonLdScript content={jsonLd} /> : null}
      <PageBanner
        title="SEO"
        minHeight="100vh"
        titleClassName="font-graphik text-[22px] font-[300] leading-[1.3] text-white sm:text-[32px] sm:leading-[1.35] md:text-[50px] md:leading-[1.4] lg:text-[65px] lg:leading-[1.35] xl:text-[80px] xl:leading-[1.3] 2xl:leading-[1.25]"
      />

      <AppFigmaSections
        content={seoAppFigmaContent}
        testimonials={testimonials}
        clientLogos={clientLogos}
        showIndustries
        showWhyFullImage
        showTechnologies
      />

      <LandingOurWork />
      <ProjectContactForm
        title="Have a project? Let's talk about it!"
        figmaLayout
        contactForm={contactForm}
      />
      <Accordion
        title="FAQs"
        items={seoAppFaqItems}
        className="!min-h-0 !py-[122px]"
        titleClassName="mx-auto mb-12 max-w-[1518px] px-5 text-left font-graphik text-[32px] font-medium leading-[42px] text-white md:text-[clamp(35px,2.604vw,50px)] md:leading-[1.28]"
      />
    </main>
  );
}
