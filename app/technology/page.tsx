import Accordion, {
  type AccordionItem,
} from "@/app/components/sections/Accordion";
import AppFigmaSections from "@/app/components/sections/AppFigmaSections";
import ProjectContactForm from "@/app/components/sections/ProjectContactForm";
import { fetchDefaultContactFormProps } from "@/app/lib/contact-api";
import PageBanner from "@/app/components/ui/PageBanner";
import { fetchAboutProofContent } from "@/app/lib/about-proof";
import { technologyFigmaContent } from "./technology-content";

import { buildStaticPageMetadata } from "@/app/lib/static-page-metadata";
import LandingOurWork from "@/app/components/sections/LandingOurWork";
import JsonLdScript from "@/app/components/seo/JsonLdScript";
import { buildLandingPageJsonLd } from "@/app/lib/landing-aeo";

export const revalidate = 3600;

export const metadata = buildStaticPageMetadata({
  path: "/technology/",
  title: "Technology Solutions Company in Saudi Arabia | CWIT",
  description:
    "CWIT builds technology solutions in Saudi Arabia — SaaS platforms, APIs, cloud architecture, and integrations that ship faster and scale reliably.",
});

const technologyFaqItems: AccordionItem[] = [
  {
    id: 1,
    title: "What technology solutions do you offer?",
    content:
      "We cover product strategy, SaaS platforms, web and mobile apps, APIs, cloud architecture, integrations, analytics, and ongoing optimization.",
  },
  {
    id: 2,
    title: "Can you build a SaaS product from scratch?",
    content:
      "Yes. We start with discovery and UX, then design and build a scalable, maintainable platform ready for launch and growth.",
  },
  {
    id: 3,
    title: "Do you integrate with our existing systems?",
    content:
      "Yes. We connect CRM, payments, data warehouses, auth, and third-party APIs so your product stack works as one system.",
  },
  {
    id: 4,
    title: "Which technology segments do you support?",
    content:
      "We deliver solutions for SaaS and platforms, startups, fintech, enterprise SaaS, AI and data, and IT service providers.",
  },
  {
    id: 5,
    title: "How do you handle cloud and scalability?",
    content:
      "We architect cloud infrastructure for reliability and scale, with monitoring, automation, and performance built in from the start.",
  },
  {
    id: 6,
    title: "Do you provide support after launch?",
    content:
      "We offer ongoing maintenance, feature development, performance optimization, and technical consulting after launch.",
  },
];

export default async function TechnologyPage() {
  const { testimonials, clientLogos } =
    await fetchAboutProofContent("technology");
  const contactForm = await fetchDefaultContactFormProps();

  const jsonLd = buildLandingPageJsonLd({
    path: "/technology/",
    pageTitle: "Technology",
    faqs: technologyFaqItems,
  });

  return (
    <main className="relative min-h-screen bg-black">
      {jsonLd ? <JsonLdScript content={jsonLd} /> : null}
      <PageBanner
        title="Technology"
        minHeight="100vh"
        titleClassName="font-graphik text-[22px] font-[300] leading-[1.3] text-white sm:text-[32px] sm:leading-[1.35] md:text-[50px] md:leading-[1.4] lg:text-[65px] lg:leading-[1.35] xl:text-[80px] xl:leading-[1.3] 2xl:leading-[1.25]"
      />

      <AppFigmaSections
        content={technologyFigmaContent}
        testimonials={testimonials}
        clientLogos={clientLogos}
        showWhyCards
        showAugmentedSection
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
        items={technologyFaqItems}
        className="!min-h-0 !py-[122px]"
        titleClassName="mx-auto mb-12 max-w-[1518px] px-5 text-left font-graphik text-[32px] font-medium leading-[42px] text-white md:text-[clamp(35px,2.604vw,50px)] md:leading-[1.28]"
      />
    </main>
  );
}
