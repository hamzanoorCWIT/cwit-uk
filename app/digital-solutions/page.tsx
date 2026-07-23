import Accordion, {
  type AccordionItem,
} from "@/app/components/sections/Accordion";
import AppFigmaSections from "@/app/components/sections/AppFigmaSections";
import ProjectContactForm from "@/app/components/sections/ProjectContactForm";
import { fetchDefaultContactFormProps } from "@/app/lib/contact-api";
import PageBanner from "@/app/components/ui/PageBanner";
import { fetchAboutProofContent } from "@/app/lib/about-proof";
import { digitalSolutionsFigmaContent } from "./digital-solutions-content";

import { buildStaticPageMetadata } from "@/app/lib/static-page-metadata";
import LandingOurWork from "@/app/components/sections/LandingOurWork";
import JsonLdScript from "@/app/components/seo/JsonLdScript";
import { buildLandingPageJsonLd } from "@/app/lib/landing-aeo";

export const revalidate = 3600;

export const metadata = buildStaticPageMetadata({
  path: "/digital-solutions/",
  title: "Digital Solutions Company in Saudi Arabia | CWIT",
  description: "CWIT is a digital solutions company in Saudi Arabia, delivering web, mobile, and software products that help businesses transform and grow.",
});

const digitalSolutionsFaqItems: AccordionItem[] = [
  {
    id: 1,
    title: "What digital solutions do you offer?",
    content:
      "We cover digital strategy, websites, apps, platforms, integrations, automation, analytics, and ongoing optimization for businesses across industries.",
  },
  {
    id: 2,
    title: "Can you help with digital transformation from scratch?",
    content:
      "Yes. We start with discovery and prioritization, then design and build solutions that modernize customer experience and internal operations in phases.",
  },
  {
    id: 3,
    title: "Do you integrate with our existing systems?",
    content:
      "Yes. We connect CRM, CMS, payments, ERP, analytics, and other business tools so your digital stack works together.",
  },
  {
    id: 4,
    title: "Which industries do you support?",
    content:
      "We deliver digital solutions for enterprise, startups, government, retail, technology, industrial, and other growth-focused organizations.",
  },
  {
    id: 5,
    title: "How do you measure success after launch?",
    content:
      "We track performance, conversion, engagement, and operational outcomes, then refine the experience based on real usage and business goals.",
  },
  {
    id: 6,
    title: "Do you provide support after launch?",
    content:
      "We offer ongoing maintenance, feature development, performance optimization, content support, and technical consulting after launch.",
  },
];

export default async function DigitalSolutionsPage() {
  const { testimonials, clientLogos } =
    await fetchAboutProofContent("digital-solutions");
  const contactForm = await fetchDefaultContactFormProps();

  const jsonLd = buildLandingPageJsonLd({
    path: "/digital-solutions/",
    pageTitle: "Digital Solutions",
    faqs: digitalSolutionsFaqItems,
  });

  return (
    <main className="relative min-h-screen bg-black">
      {jsonLd ? <JsonLdScript content={jsonLd} /> : null}
      <PageBanner
        title="Digital Solutions"
        minHeight="100vh"
        titleClassName="font-graphik text-[22px] font-[300] leading-[1.3] text-white sm:text-[32px] sm:leading-[1.35] md:text-[50px] md:leading-[1.4] lg:text-[65px] lg:leading-[1.35] xl:text-[80px] xl:leading-[1.3] 2xl:leading-[1.25]"
      />

      <AppFigmaSections
        content={digitalSolutionsFigmaContent}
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
        items={digitalSolutionsFaqItems}
        className="!min-h-0 !py-[122px]"
        titleClassName="mx-auto mb-12 max-w-[1518px] px-5 text-left font-graphik text-[32px] font-medium leading-[42px] text-white md:text-[clamp(35px,2.604vw,50px)] md:leading-[1.28]"
      />
    </main>
  );
}
