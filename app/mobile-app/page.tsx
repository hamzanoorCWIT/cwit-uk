import PageBanner from "@/app/components/ui/PageBanner";
import AppFigmaSections from "@/app/components/sections/AppFigmaSections";
import ProjectContactForm from "../components/sections/ProjectContactForm";
import { fetchDefaultContactFormProps } from "@/app/lib/contact-api";
import Accordion, { AccordionItem } from "../components/sections/Accordion";
import { mobileAppFigmaContent } from "./mobile-app-content";
import { fetchAboutProofContent } from "@/app/lib/about-proof";

import { buildStaticPageMetadata } from "@/app/lib/static-page-metadata";
import LandingOurWork from "@/app/components/sections/LandingOurWork";
import JsonLdScript from "@/app/components/seo/JsonLdScript";
import { buildLandingPageJsonLd } from "@/app/lib/landing-aeo";

export const revalidate = 3600;

export const metadata = buildStaticPageMetadata({
  path: "/mobile-app/",
  title: "Mobile App Development Company in Saudi Arabia | CWIT",
  description: "CWIT is a start-to-end mobile app development company in Saudi Arabia, building high-performance native iOS and Android apps from product strategy to launch.",
});

const mobileAppFaqItems: AccordionItem[] = [
  {
    id: 1,
    title: "What strategies do you use for optimizing website speed and performance?",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed posuere velit aliquet suscipit volutpat. Curabitur iaculis ornare est.",
  },
  {
    id: 2,
    title: "How do you ensure data security and privacy for websites operating within Dubai’s legal framework?",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed posuere velit aliquet suscipit volutpat. Curabitur iaculis ornare est. Vivamus eget nisi in turpis convallis tempor. Morbi bibendum velit vel justo tristique dapibus et nec eros. Etiam lacinia, risus et elementum vehicula, justo justo pulvinar nunc, eu auctor massa turpis vel ex. Integer faucibus dolor nibh, eu aliquet mauris mollis a. Aenean sodales ultricies leo eu elementum.",
  },
  {
    id: 3,
    title: "What are your capabilities in creating multilingual websites, particularly in Arabic and English?",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed posuere velit aliquet suscipit volutpat. Curabitur iaculis ornare est.",
  },
  {
    id: 4,
    title: "How do you approach search engine optimization (SEO) for the MENA region, particularly?",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed posuere velit aliquet suscipit volutpat. Curabitur iaculis ornare est.",
  },
  {
    id: 5,
    title: "What post-launch support and maintenance services do you offer for websites?",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed posuere velit aliquet suscipit volutpat. Curabitur iaculis ornare est.",
  },
  {
    id: 6,
    title: "What is your experience with creating websites for Dubai’s real estate and tourism sector?",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed posuere velit aliquet suscipit volutpat. Curabitur iaculis ornare est.",
  },
  {
    id: 7,
    title: "How do you tailor e-commerce solutions for the retail and shopping industry?",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed posuere velit aliquet suscipit volutpat. Curabitur iaculis ornare est.",
  },
  {
    id: 8,
    title: "What measures do you take to optimize websites for high traffic during Dubai’s peak tourist seasons?",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed posuere velit aliquet suscipit volutpat. Curabitur iaculis ornare est.",
  },
];

export default async function MobileAppPage() {
  const { testimonials, clientLogos } =
    await fetchAboutProofContent("mobile-app");
  const contactForm = await fetchDefaultContactFormProps();

  const jsonLd = buildLandingPageJsonLd({
    path: "/mobile-app/",
    pageTitle: "Mobile Apps",
    faqs: mobileAppFaqItems,
  });

  return (
    <main className="min-h-screen relative bg-black">
      {jsonLd ? <JsonLdScript content={jsonLd} /> : null}
      {/* Title sized like the about-us banner heading (DigitalExperienceBanner). */}
      <PageBanner
        title="Mobile Apps"
        minHeight="100vh"
        titleClassName="font-graphik text-[22px] sm:text-[32px] md:text-[50px] lg:text-[65px] xl:text-[80px] font-[300] text-white leading-[1.3] sm:leading-[1.35] md:leading-[1.4] lg:leading-[1.35] xl:leading-[1.3] 2xl:leading-[1.25]"
      />
      <AppFigmaSections
        content={mobileAppFigmaContent}
        testimonials={testimonials}
        clientLogos={clientLogos}
        showIndustries
        showWhyCards
        showTechnologies
      />

      <LandingOurWork />
      <ProjectContactForm title={"Have a project? Let's talk about it!"} figmaLayout  contactForm={contactForm} />
      <Accordion
        title="FAQs"
        items={mobileAppFaqItems}
        className="!min-h-0 !py-[122px]"
        titleClassName="mx-auto mb-12 max-w-[1518px] px-5 text-left font-graphik text-[32px] font-medium leading-[42px] text-white md:text-[clamp(35px,2.604vw,50px)] md:leading-[1.28]"
      />
    </main>
  );
}
