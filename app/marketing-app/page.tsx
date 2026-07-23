import Accordion, {
  type AccordionItem,
} from "@/app/components/sections/Accordion";
import AppFigmaSections from "@/app/components/sections/AppFigmaSections";
import ProjectContactForm from "@/app/components/sections/ProjectContactForm";
import { fetchDefaultContactFormProps } from "@/app/lib/contact-api";
import PageBanner from "@/app/components/ui/PageBanner";
import { fetchAboutProofContent } from "@/app/lib/about-proof";
import { marketingAppFigmaContent } from "./marketing-app-content";

import { buildStaticPageMetadata } from "@/app/lib/static-page-metadata";
import LandingOurWork from "@/app/components/sections/LandingOurWork";
import JsonLdScript from "@/app/components/seo/JsonLdScript";
import { buildLandingPageJsonLd } from "@/app/lib/landing-aeo";

export const revalidate = 3600;

export const metadata = buildStaticPageMetadata({
  path: "/marketing-app/",
  title: "Digital Marketing Agency in Saudi Arabia | CWIT",
  description: "CWIT is a leading digital marketing agency in Saudi Arabia, driving growth through performance marketing, social media, content, and paid campaigns.",
});

const marketingAppFaqItems: AccordionItem[] = [
  {
    id: 1,
    title: "What digital marketing services do you offer?",
    content:
      "We cover social media marketing, SEO and SEM, Google Ads (PPC), content marketing, campaign strategy, and performance reporting tailored to your goals.",
  },
  {
    id: 2,
    title: "Do you create strategy before running campaigns?",
    content:
      "Yes. Every engagement starts with audience, competitor, and channel discovery so creative and media decisions support clear business outcomes.",
  },
  {
    id: 3,
    title: "Can you manage both organic and paid channels together?",
    content:
      "Yes. We integrate SEO, social, content, and PPC so organic and paid efforts reinforce each other instead of competing for the same audience.",
  },
  {
    id: 4,
    title: "How do you measure marketing performance?",
    content:
      "We track traffic, engagement, leads, conversions, and cost efficiency, then report progress with clear recommendations for what to improve next.",
  },
  {
    id: 5,
    title: "Do you work with brands across different industries?",
    content:
      "Yes. We support travel, finance, education, fashion, technology, F&B, and other sectors with industry-aware messaging and channel plans.",
  },
  {
    id: 6,
    title: "How quickly can campaigns launch?",
    content:
      "Timelines depend on scope, but after discovery we move quickly into creative setup, tracking, and launch with a clear activation plan.",
  },
];

export default async function MarketingAppPage() {
  const { testimonials, clientLogos } =
    await fetchAboutProofContent("marketing-app");
  const contactForm = await fetchDefaultContactFormProps();

  const jsonLd = buildLandingPageJsonLd({
    path: "/marketing-app/",
    pageTitle: "Marketing",
    faqs: marketingAppFaqItems,
  });

  return (
    <main className="relative min-h-screen bg-black">
      {jsonLd ? <JsonLdScript content={jsonLd} /> : null}
      <PageBanner
        title="Marketing"
        minHeight="100vh"
        titleClassName="font-graphik text-[22px] font-[300] leading-[1.3] text-white sm:text-[32px] sm:leading-[1.35] md:text-[50px] md:leading-[1.4] lg:text-[65px] lg:leading-[1.35] xl:text-[80px] xl:leading-[1.3] 2xl:leading-[1.25]"
      />

      <AppFigmaSections
        content={marketingAppFigmaContent}
        testimonials={testimonials}
        clientLogos={clientLogos}
        showWhyCards
        showProcess
      />

      <LandingOurWork />
      <ProjectContactForm
        title="Have a project? Let's talk about it!"
        figmaLayout
        contactForm={contactForm}
      />
      <Accordion
        title="FAQs"
        items={marketingAppFaqItems}
        className="!min-h-0 !py-[122px]"
        titleClassName="mx-auto mb-12 max-w-[1518px] px-5 text-left font-graphik text-[32px] font-medium leading-[42px] text-white md:text-[clamp(35px,2.604vw,50px)] md:leading-[1.28]"
      />
    </main>
  );
}
