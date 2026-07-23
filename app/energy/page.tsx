import Accordion, {
  type AccordionItem,
} from "@/app/components/sections/Accordion";
import AppFigmaSections from "@/app/components/sections/AppFigmaSections";
import ProjectContactForm from "@/app/components/sections/ProjectContactForm";
import { fetchDefaultContactFormProps } from "@/app/lib/contact-api";
import PageBanner from "@/app/components/ui/PageBanner";
import { fetchAboutProofContent } from "@/app/lib/about-proof";
import { energyFigmaContent } from "./energy-content";

import { buildStaticPageMetadata } from "@/app/lib/static-page-metadata";
import LandingOurWork from "@/app/components/sections/LandingOurWork";
import JsonLdScript from "@/app/components/seo/JsonLdScript";
import { buildLandingPageJsonLd } from "@/app/lib/landing-aeo";

export const revalidate = 3600;

export const metadata = buildStaticPageMetadata({
  path: "/energy/",
  title: "Energy Digital Solutions Company in Saudi Arabia | CWIT",
  description:
    "CWIT builds energy and utility digital solutions in Saudi Arabia — customer portals, field apps, monitoring dashboards, and integrations that modernize operations.",
});

const energyFaqItems: AccordionItem[] = [
  {
    id: 1,
    title: "What digital solutions do you offer for the energy sector?",
    content:
      "We cover digital strategy, customer portals, field apps, monitoring dashboards, integrations, analytics, and ongoing optimization for energy and utilities.",
  },
  {
    id: 2,
    title: "Can you help modernize legacy energy systems?",
    content:
      "Yes. We start with discovery and prioritization, then design and build solutions that modernize operations and customer experience in phases.",
  },
  {
    id: 3,
    title: "Do you integrate with SCADA, ERP, and IoT data?",
    content:
      "Yes. We connect SCADA, ERP, CRM, and IoT sensors so your operations and customer data work together as one system.",
  },
  {
    id: 4,
    title: "Which energy segments do you support?",
    content:
      "We deliver solutions for oil and gas, renewables, utilities, power and grid, cleantech, and energy field services.",
  },
  {
    id: 5,
    title: "How do you handle security and reliability?",
    content:
      "We build secure, monitored platforms with reliability and performance designed in from the start, suited to critical operations.",
  },
  {
    id: 6,
    title: "Do you provide support after launch?",
    content:
      "We offer ongoing maintenance, feature development, performance optimization, and technical consulting after launch.",
  },
];

export default async function EnergyPage() {
  const { testimonials, clientLogos } = await fetchAboutProofContent("energy");
  const contactForm = await fetchDefaultContactFormProps();

  const jsonLd = buildLandingPageJsonLd({
    path: "/energy/",
    pageTitle: "Energy",
    faqs: energyFaqItems,
  });

  return (
    <main className="relative min-h-screen bg-black">
      {jsonLd ? <JsonLdScript content={jsonLd} /> : null}
      <PageBanner
        title="Energy"
        minHeight="100vh"
        titleClassName="font-graphik text-[22px] font-[300] leading-[1.3] text-white sm:text-[32px] sm:leading-[1.35] md:text-[50px] md:leading-[1.4] lg:text-[65px] lg:leading-[1.35] xl:text-[80px] xl:leading-[1.3] 2xl:leading-[1.25]"
      />

      <AppFigmaSections
        content={energyFigmaContent}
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
        items={energyFaqItems}
        className="!min-h-0 !py-[122px]"
        titleClassName="mx-auto mb-12 max-w-[1518px] px-5 text-left font-graphik text-[32px] font-medium leading-[42px] text-white md:text-[clamp(35px,2.604vw,50px)] md:leading-[1.28]"
      />
    </main>
  );
}
