import PageBanner from "@/app/components/ui/PageBanner";
import AppFigmaSections from "@/app/components/sections/AppFigmaSections";
import ProjectContactForm from "../components/sections/ProjectContactForm";
import { fetchDefaultContactFormProps } from "@/app/lib/contact-api";
import Accordion, { AccordionItem } from "../components/sections/Accordion";
import { uiUxFigmaContent } from "./ui-ux-app-content";
import { fetchAboutProofContent } from "@/app/lib/about-proof";

import { buildStaticPageMetadata } from "@/app/lib/static-page-metadata";
import LandingOurWork from "@/app/components/sections/LandingOurWork";
import JsonLdScript from "@/app/components/seo/JsonLdScript";
import { buildLandingPageJsonLd } from "@/app/lib/landing-aeo";

export const revalidate = 3600;

export const metadata = buildStaticPageMetadata({
  path: "/ui-ux-app/",
  title: "UI/UX Design Company in Saudi Arabia | CWIT",
  description:
    "CWIT is a UI/UX design company in Saudi Arabia — user research, wireframes, high-fidelity UI, and design systems that make products effortless and engaging.",
});

const uiUxFaqItems: AccordionItem[] = [
  {
    id: 1,
    title: "What UI/UX design services do you offer?",
    content:
      "We cover user research, UX strategy, wireframing, prototyping, visual UI design, design systems, usability testing, and design QA.",
  },
  {
    id: 2,
    title: "Do you start with research or jump straight to design?",
    content:
      "We start with research and discovery to understand users and goals, then move into wireframes, UI, and testing so decisions are evidence-based.",
  },
  {
    id: 3,
    title: "Can you build a design system for our product?",
    content:
      "Yes. We create scalable component libraries and design tokens that keep your product consistent and faster to build across teams.",
  },
  {
    id: 4,
    title: "Do you redesign existing products?",
    content:
      "Yes. We run UX audits to uncover friction and opportunities, then redesign flows and interfaces to improve usability and conversion.",
  },
  {
    id: 5,
    title: "How do you hand off designs to developers?",
    content:
      "We provide developer-ready specs, assets, and prototypes, and run design QA so the built product stays true to the design intent.",
  },
  {
    id: 6,
    title: "Do you test designs with real users?",
    content:
      "Yes. We run usability testing and use analytics to validate designs and keep refining the experience after launch.",
  },
];

export default async function UiUxAppPage() {
  const { testimonials, clientLogos } = await fetchAboutProofContent("ui-ux-app");
  const contactForm = await fetchDefaultContactFormProps();

  const jsonLd = buildLandingPageJsonLd({
    path: "/ui-ux-app/",
    pageTitle: "UI/UX Design",
    faqs: uiUxFaqItems,
  });

  return (
    <main className="min-h-screen relative bg-black">
      {jsonLd ? <JsonLdScript content={jsonLd} /> : null}
      <PageBanner
        title="UI/UX Design"
        minHeight="100vh"
        titleClassName="font-graphik text-[22px] sm:text-[32px] md:text-[50px] lg:text-[65px] xl:text-[80px] font-[300] text-white leading-[1.3] sm:leading-[1.35] md:leading-[1.4] lg:leading-[1.35] xl:leading-[1.3] 2xl:leading-[1.25]"
      />
      <AppFigmaSections
        content={uiUxFigmaContent}
        testimonials={testimonials}
        clientLogos={clientLogos}
        showIndustries
        showWhyCards
        showTechnologies
      />

      <LandingOurWork />
      <ProjectContactForm title={"Have a project? Let's talk about it!"} figmaLayout contactForm={contactForm} />
      <Accordion
        title="FAQs"
        items={uiUxFaqItems}
        className="!min-h-0 !py-[122px]"
        titleClassName="mx-auto mb-12 max-w-[1518px] px-5 text-left font-graphik text-[32px] font-medium leading-[42px] text-white md:text-[clamp(35px,2.604vw,50px)] md:leading-[1.28]"
      />
    </main>
  );
}
