import Accordion, {
  type AccordionItem,
} from "@/app/components/sections/Accordion";
import AppFigmaSections from "@/app/components/sections/AppFigmaSections";
import ProjectContactForm from "@/app/components/sections/ProjectContactForm";
import { fetchDefaultContactFormProps } from "@/app/lib/contact-api";
import PageBanner from "@/app/components/ui/PageBanner";
import { fetchAboutProofContent } from "@/app/lib/about-proof";
import { reactFigmaContent } from "./react-content";

import { buildStaticPageMetadata } from "@/app/lib/static-page-metadata";
import LandingOurWork from "@/app/components/sections/LandingOurWork";
import JsonLdScript from "@/app/components/seo/JsonLdScript";
import { buildLandingPageJsonLd } from "@/app/lib/landing-aeo";

export const revalidate = 3600;

export const metadata = buildStaticPageMetadata({
  path: "/react/",
  title: "React Development Company in Saudi Arabia | CWIT",
  description: "CWIT is a React development company in Saudi Arabia, building fast, scalable web apps and interfaces with React and modern JavaScript.",
});

const reactFaqItems: AccordionItem[] = [
  {
    id: 1,
    title: "What React services do you offer?",
    content:
      "We cover React web apps, Next.js applications, component systems, TypeScript front ends, React Native, API integrations, performance optimization, and ongoing front-end support.",
  },
  {
    id: 2,
    title: "Do you work with Next.js as well as React?",
    content:
      "Yes. We build with React and Next.js depending on SEO, rendering, routing, and product requirements.",
  },
  {
    id: 3,
    title: "Can you rebuild an existing front end in React?",
    content:
      "Yes. We can audit the current UI, plan migration in phases, preserve critical flows, and rebuild with a maintainable React architecture.",
  },
  {
    id: 4,
    title: "How do you ensure React app performance?",
    content:
      "We focus on rendering efficiency, code splitting, bundle size, caching strategies, accessibility, and real-device testing throughout delivery.",
  },
  {
    id: 5,
    title: "Do you integrate React apps with backends and third-party APIs?",
    content:
      "Yes. We connect React UIs to REST, GraphQL, auth providers, CMS platforms, and other business systems through secure API layers.",
  },
  {
    id: 6,
    title: "Do you provide support after launch?",
    content:
      "We offer maintenance, feature development, performance improvements, dependency updates, and technical consulting after launch.",
  },
];

export default async function ReactPage() {
  const { testimonials, clientLogos } =
    await fetchAboutProofContent("react");
  const contactForm = await fetchDefaultContactFormProps();

  const jsonLd = buildLandingPageJsonLd({
    path: "/react/",
    pageTitle: "React",
    faqs: reactFaqItems,
  });

  return (
    <main className="relative min-h-screen bg-black">
      {jsonLd ? <JsonLdScript content={jsonLd} /> : null}
      <PageBanner
        title="React"
        minHeight="100vh"
        titleClassName="font-graphik text-[22px] font-[300] leading-[1.3] text-white sm:text-[32px] sm:leading-[1.35] md:text-[50px] md:leading-[1.4] lg:text-[65px] lg:leading-[1.35] xl:text-[80px] xl:leading-[1.3] 2xl:leading-[1.25]"
      />

      <AppFigmaSections
        content={reactFigmaContent}
        testimonials={testimonials}
        clientLogos={clientLogos}
        showWhyCards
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
        items={reactFaqItems}
        className="!min-h-0 !py-[122px]"
        titleClassName="mx-auto mb-12 max-w-[1518px] px-5 text-left font-graphik text-[32px] font-medium leading-[42px] text-white md:text-[clamp(35px,2.604vw,50px)] md:leading-[1.28]"
      />
    </main>
  );
}
