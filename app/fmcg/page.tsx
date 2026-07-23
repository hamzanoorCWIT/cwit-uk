import Accordion, {
  type AccordionItem,
} from "@/app/components/sections/Accordion";
import AppFigmaSections from "@/app/components/sections/AppFigmaSections";
import ProjectContactForm from "@/app/components/sections/ProjectContactForm";
import { fetchDefaultContactFormProps } from "@/app/lib/contact-api";
import PageBanner from "@/app/components/ui/PageBanner";
import { fetchAboutProofContent } from "@/app/lib/about-proof";
import { fmcgFigmaContent } from "./fmcg-content";

import { buildStaticPageMetadata } from "@/app/lib/static-page-metadata";
import LandingOurWork from "@/app/components/sections/LandingOurWork";
import JsonLdScript from "@/app/components/seo/JsonLdScript";
import { buildLandingPageJsonLd } from "@/app/lib/landing-aeo";

export const revalidate = 3600;

export const metadata = buildStaticPageMetadata({
  path: "/fmcg/",
  title: "FMCG Digital Solutions Company in Saudi Arabia | CWIT",
  description:
    "CWIT builds FMCG digital solutions in Saudi Arabia — D2C stores, trade and distributor apps, retail execution, and analytics that grow sales across every channel.",
});

const fmcgFaqItems: AccordionItem[] = [
  {
    id: 1,
    title: "What digital solutions do you offer for FMCG brands?",
    content:
      "We cover brand and commerce strategy, D2C stores, distributor and order apps, retail execution tools, integrations, analytics, and ongoing optimization.",
  },
  {
    id: 2,
    title: "Can you launch a D2C store from scratch?",
    content:
      "Yes. We start with strategy and UX, then design and build a fast, conversion-ready store with payments, catalog, and fulfilment integrations.",
  },
  {
    id: 3,
    title: "Do you build tools for distributors and trade teams?",
    content:
      "Yes. We build distributor portals, ordering apps, and retail execution tools so your trade channel and field teams work as one connected system.",
  },
  {
    id: 4,
    title: "Which FMCG segments do you support?",
    content:
      "We deliver digital solutions for food and beverage, personal care, household goods, health and wellness, beauty, and retail and distribution brands.",
  },
  {
    id: 5,
    title: "Do you integrate with our existing systems?",
    content:
      "Yes. We connect ERP, CRM, payments, POS, logistics, and analytics so your commerce and trade data stay in sync.",
  },
  {
    id: 6,
    title: "How do you measure success after launch?",
    content:
      "We track sales, conversion, repeat purchase, and trade performance, then refine the experience based on real shopper and channel data.",
  },
];

export default async function FmcgPage() {
  const { testimonials, clientLogos } = await fetchAboutProofContent("fmcg");
  const contactForm = await fetchDefaultContactFormProps();

  const jsonLd = buildLandingPageJsonLd({
    path: "/fmcg/",
    pageTitle: "FMCG",
    faqs: fmcgFaqItems,
  });

  return (
    <main className="relative min-h-screen bg-black">
      {jsonLd ? <JsonLdScript content={jsonLd} /> : null}
      <PageBanner
        title="FMCG"
        minHeight="100vh"
        titleClassName="font-graphik text-[22px] font-[300] leading-[1.3] text-white sm:text-[32px] sm:leading-[1.35] md:text-[50px] md:leading-[1.4] lg:text-[65px] lg:leading-[1.35] xl:text-[80px] xl:leading-[1.3] 2xl:leading-[1.25]"
      />

      <AppFigmaSections
        content={fmcgFigmaContent}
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
        items={fmcgFaqItems}
        className="!min-h-0 !py-[122px]"
        titleClassName="mx-auto mb-12 max-w-[1518px] px-5 text-left font-graphik text-[32px] font-medium leading-[42px] text-white md:text-[clamp(35px,2.604vw,50px)] md:leading-[1.28]"
      />
    </main>
  );
}
