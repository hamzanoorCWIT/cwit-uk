import Accordion, {
  type AccordionItem,
} from "@/app/components/sections/Accordion";
import AppFigmaSections from "@/app/components/sections/AppFigmaSections";
import ProjectContactForm from "@/app/components/sections/ProjectContactForm";
import { fetchDefaultContactFormProps } from "@/app/lib/contact-api";
import PageBanner from "@/app/components/ui/PageBanner";
import { fetchAboutProofContent } from "@/app/lib/about-proof";
import { retailEcommerceFigmaContent } from "./retail-ecommerce-content";

import { buildStaticPageMetadata } from "@/app/lib/static-page-metadata";
import LandingOurWork from "@/app/components/sections/LandingOurWork";
import JsonLdScript from "@/app/components/seo/JsonLdScript";
import { buildLandingPageJsonLd } from "@/app/lib/landing-aeo";

export const revalidate = 3600;

export const metadata = buildStaticPageMetadata({
  path: "/retail-ecommerce/",
  title: "Retail & Ecommerce Digital Solutions in Saudi Arabia | CWIT",
  description: "CWIT revolutionises retail and ecommerce with digital solutions — online stores, apps, and platforms that boost sales and customer experience.",
});

const retailEcommerceFaqItems: AccordionItem[] = [
  {
    id: 1,
    title: "What Retail & Ecommerce services do you offer?",
    content:
      "We cover ecommerce storefronts, omnichannel retail platforms, payments, inventory integrations, mobile commerce, loyalty systems, and analytics for brands and retailers.",
  },
  {
    id: 2,
    title: "Can you connect online stores with physical retail operations?",
    content:
      "Yes. We integrate inventory, POS, orders, and customer data so online and in-store channels stay aligned.",
  },
  {
    id: 3,
    title: "Which ecommerce platforms do you work with?",
    content:
      "We build on Magento, WooCommerce, custom commerce stacks, and headless setups based on catalog size, integrations, and growth needs.",
  },
  {
    id: 4,
    title: "Do you integrate payment gateways?",
    content:
      "Yes. We connect secure local and international payment options and optimize checkout for reliability and conversion.",
  },
  {
    id: 5,
    title: "Can you improve conversion on an existing store?",
    content:
      "Yes. We audit UX, product discovery, checkout, and performance, then improve the journeys that drive sales and retention.",
  },
  {
    id: 6,
    title: "Do you provide support after launch?",
    content:
      "We offer ongoing maintenance, feature development, performance optimization, promotions support, and technical consulting after launch.",
  },
];

export default async function RetailEcommercePage() {
  const { testimonials, clientLogos } =
    await fetchAboutProofContent("retail-ecommerce");
  const contactForm = await fetchDefaultContactFormProps();

  const jsonLd = buildLandingPageJsonLd({
    path: "/retail-ecommerce/",
    pageTitle: "Retail & Ecommerce",
    faqs: retailEcommerceFaqItems,
  });

  return (
    <main className="relative min-h-screen bg-black">
      {jsonLd ? <JsonLdScript content={jsonLd} /> : null}
      <PageBanner
        title="Retail & Ecommerce"
        minHeight="100vh"
        titleClassName="font-graphik text-[22px] font-[300] leading-[1.3] text-white sm:text-[32px] sm:leading-[1.35] md:text-[50px] md:leading-[1.4] lg:text-[65px] lg:leading-[1.35] xl:text-[80px] xl:leading-[1.3] 2xl:leading-[1.25]"
      />

      <AppFigmaSections
        content={retailEcommerceFigmaContent}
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
        items={retailEcommerceFaqItems}
        className="!min-h-0 !py-[122px]"
        titleClassName="mx-auto mb-12 max-w-[1518px] px-5 text-left font-graphik text-[32px] font-medium leading-[42px] text-white md:text-[clamp(35px,2.604vw,50px)] md:leading-[1.28]"
      />
    </main>
  );
}
