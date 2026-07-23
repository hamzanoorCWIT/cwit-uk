import Accordion, {
  type AccordionItem,
} from "@/app/components/sections/Accordion";
import AppFigmaSections from "@/app/components/sections/AppFigmaSections";
import ProjectContactForm from "@/app/components/sections/ProjectContactForm";
import { fetchDefaultContactFormProps } from "@/app/lib/contact-api";
import PageBanner from "@/app/components/ui/PageBanner";
import { fetchAboutProofContent } from "@/app/lib/about-proof";
import { salesforceFigmaContent } from "./salesforce-content";

import { buildStaticPageMetadata } from "@/app/lib/static-page-metadata";
import LandingOurWork from "@/app/components/sections/LandingOurWork";
import JsonLdScript from "@/app/components/seo/JsonLdScript";
import { buildLandingPageJsonLd } from "@/app/lib/landing-aeo";

export const revalidate = 3600;

export const metadata = buildStaticPageMetadata({
  path: "/salesforce/",
  title: "Salesforce Development & Consulting Services | CWIT",
  description: "CWIT delivers Salesforce development and consulting services for partners and customers — implementation, customisation, and integration that scale.",
});

const salesforceFaqItems: AccordionItem[] = [
  {
    id: 1,
    title: "What Salesforce services do you offer?",
    content:
      "We cover Sales Cloud, Service Cloud, Marketing Cloud, Experience Cloud, Commerce Cloud, custom Apex development, integrations, automation, and ongoing Salesforce optimization.",
  },
  {
    id: 2,
    title: "Can you customize Salesforce for our business processes?",
    content:
      "Yes. We configure objects, flows, Lightning experiences, permissions, and custom code so Salesforce reflects how your teams sell, serve, and operate.",
  },
  {
    id: 3,
    title: "Do you integrate Salesforce with other systems?",
    content:
      "Yes. We connect Salesforce with ERP, billing, marketing automation, data warehouses, and other platforms through APIs and middleware.",
  },
  {
    id: 4,
    title: "How do you handle Salesforce security and access control?",
    content:
      "We design profiles, permission sets, sharing rules, and governance practices that protect customer data while keeping the right people productive.",
  },
  {
    id: 5,
    title: "Do you help with user adoption after go-live?",
    content:
      "Yes. We provide training, documentation, process refinement, and post-launch support so teams actually use Salesforce day to day.",
  },
  {
    id: 6,
    title: "Can you migrate data into Salesforce?",
    content:
      "We plan and execute data migration from legacy CRMs or spreadsheets, including cleanup, mapping, validation, and controlled cutover.",
  },
];

export default async function SalesforcePage() {
  const { testimonials, clientLogos } =
    await fetchAboutProofContent("salesforce");
  const contactForm = await fetchDefaultContactFormProps();

  const jsonLd = buildLandingPageJsonLd({
    path: "/salesforce/",
    pageTitle: "Salesforce",
    faqs: salesforceFaqItems,
  });

  return (
    <main className="relative min-h-screen bg-black">
      {jsonLd ? <JsonLdScript content={jsonLd} /> : null}
      <PageBanner
        title="Salesforce"
        minHeight="100vh"
        titleClassName="font-graphik text-[22px] font-[300] leading-[1.3] text-white sm:text-[32px] sm:leading-[1.35] md:text-[50px] md:leading-[1.4] lg:text-[65px] lg:leading-[1.35] xl:text-[80px] xl:leading-[1.3] 2xl:leading-[1.25]"
      />

      <AppFigmaSections
        content={salesforceFigmaContent}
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
        items={salesforceFaqItems}
        className="!min-h-0 !py-[122px]"
        titleClassName="mx-auto mb-12 max-w-[1518px] px-5 text-left font-graphik text-[32px] font-medium leading-[42px] text-white md:text-[clamp(35px,2.604vw,50px)] md:leading-[1.28]"
      />
    </main>
  );
}
