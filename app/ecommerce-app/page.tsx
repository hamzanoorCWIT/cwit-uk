import Accordion, {
  type AccordionItem,
} from "@/app/components/sections/Accordion";
import AppFigmaSections from "@/app/components/sections/AppFigmaSections";
import ProjectContactForm from "@/app/components/sections/ProjectContactForm";
import { fetchDefaultContactFormProps } from "@/app/lib/contact-api";
import PageBanner from "@/app/components/ui/PageBanner";
import { fetchAboutProofContent } from "@/app/lib/about-proof";
import { ecommerceAppFigmaContent } from "./ecommerce-app-content";

import { buildStaticPageMetadata } from "@/app/lib/static-page-metadata";
import LandingOurWork from "@/app/components/sections/LandingOurWork";
import JsonLdScript from "@/app/components/seo/JsonLdScript";
import { buildLandingPageJsonLd } from "@/app/lib/landing-aeo";

export const revalidate = 3600;

export const metadata = buildStaticPageMetadata({
  path: "/ecommerce-app/",
  title: "Ecommerce Web Design & Development in Saudi Arabia | CWIT",
  description: "CWIT builds high-converting ecommerce websites and online stores in Saudi Arabia, with custom design, development, and secure payment integrations.",
});

const ecommerceAppFaqItems: AccordionItem[] = [
  {
    id: 1,
    title: "What ecommerce platforms do you build on?",
    content:
      "We design and develop stores on Magento, WooCommerce, and custom stacks, recommending the platform based on catalog size, integrations, scalability, and your operational needs.",
  },
  {
    id: 2,
    title: "Can I fully customize the look of my online store?",
    content:
      "Yes. Your store follows your brand and ideas. We handle design and development while you retain control over layout, visuals, and content direction.",
  },
  {
    id: 3,
    title: "Do you integrate payment gateways?",
    content:
      "Yes. We integrate secure local and international payment gateways and ensure checkout flows are reliable, tested, and conversion-focused.",
  },
  {
    id: 4,
    title: "Can you connect the store with a physical retail operation?",
    content:
      "Yes. We can integrate inventory, orders, and related retail workflows so online and offline operations stay aligned.",
  },
  {
    id: 5,
    title: "Do you help with SEO for ecommerce sites?",
    content:
      "Yes. We structure product pages, category architecture, metadata, and technical foundations to support organic discovery and conversion.",
  },
  {
    id: 6,
    title: "Do you provide support after launch?",
    content:
      "We offer ongoing maintenance, performance optimization, feature updates, and operational support after your store goes live.",
  },
];

export default async function EcommerceAppPage() {
  const { testimonials, clientLogos } =
    await fetchAboutProofContent("ecommerce-app");
  const contactForm = await fetchDefaultContactFormProps();

  const jsonLd = buildLandingPageJsonLd({
    path: "/ecommerce-app/",
    pageTitle: "Ecommerce",
    faqs: ecommerceAppFaqItems,
  });

  return (
    <main className="relative min-h-screen bg-black">
      {jsonLd ? <JsonLdScript content={jsonLd} /> : null}
      <PageBanner
        title="Ecommerce"
        minHeight="100vh"
        titleClassName="font-graphik text-[22px] font-[300] leading-[1.3] text-white sm:text-[32px] sm:leading-[1.35] md:text-[50px] md:leading-[1.4] lg:text-[65px] lg:leading-[1.35] xl:text-[80px] xl:leading-[1.3] 2xl:leading-[1.25]"
      />

      <AppFigmaSections
        content={ecommerceAppFigmaContent}
        testimonials={testimonials}
        clientLogos={clientLogos}
        showIndustries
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
        items={ecommerceAppFaqItems}
        className="!min-h-0 !py-[122px]"
        titleClassName="mx-auto mb-12 max-w-[1518px] px-5 text-left font-graphik text-[32px] font-medium leading-[42px] text-white md:text-[clamp(35px,2.604vw,50px)] md:leading-[1.28]"
      />
    </main>
  );
}
