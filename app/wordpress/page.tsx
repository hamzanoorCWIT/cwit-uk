import Accordion, {
  type AccordionItem,
} from "@/app/components/sections/Accordion";
import AppFigmaSections from "@/app/components/sections/AppFigmaSections";
import ProjectContactForm from "@/app/components/sections/ProjectContactForm";
import { fetchDefaultContactFormProps } from "@/app/lib/contact-api";
import PageBanner from "@/app/components/ui/PageBanner";
import { fetchAboutProofContent } from "@/app/lib/about-proof";
import { wordpressFigmaContent } from "./wordpress-content";

import { buildStaticPageMetadata } from "@/app/lib/static-page-metadata";
import LandingOurWork from "@/app/components/sections/LandingOurWork";
import JsonLdScript from "@/app/components/seo/JsonLdScript";
import { buildLandingPageJsonLd } from "@/app/lib/landing-aeo";

export const revalidate = 3600;

export const metadata = buildStaticPageMetadata({
  path: "/wordpress/",
  title: "WordPress Development Company in Saudi Arabia | CWIT",
  description: "CWIT is a WordPress development company in Saudi Arabia, building fast, secure, and scalable WordPress websites, themes, and custom plugins.",
});

const wordpressFaqItems: AccordionItem[] = [
  {
    id: 1,
    title: "What WordPress services do you offer?",
    content:
      "We cover custom theme and plugin development, WooCommerce stores, headless WordPress, Gutenberg workflows, multisite setups, WordPress VIP, migrations, performance, and security hardening.",
  },
  {
    id: 2,
    title: "Can you migrate an existing site to WordPress?",
    content:
      "Yes. We plan content and URL migration, preserve SEO signals where possible, and move you onto WordPress through a controlled cutover process.",
  },
  {
    id: 3,
    title: "Do you build WooCommerce online stores?",
    content:
      "Yes. We design and develop WooCommerce experiences with catalogs, payments, shipping, and operational workflows tailored to your business.",
  },
  {
    id: 4,
    title: "Can WordPress work as a headless CMS?",
    content:
      "Yes. We can keep WordPress as the content backend and deliver modern front ends through APIs when that architecture fits your product needs.",
  },
  {
    id: 5,
    title: "How do you handle WordPress security and performance?",
    content:
      "We harden configurations, optimize caching and assets, review plugins, and set up monitoring practices so sites stay fast and protected.",
  },
  {
    id: 6,
    title: "Do you provide support after launch?",
    content:
      "We offer ongoing maintenance, updates, content support, feature development, and performance optimization after your WordPress site goes live.",
  },
];

export default async function WordpressPage() {
  const { testimonials, clientLogos } =
    await fetchAboutProofContent("wordpress");
  const contactForm = await fetchDefaultContactFormProps();

  const jsonLd = buildLandingPageJsonLd({
    path: "/wordpress/",
    pageTitle: "WordPress",
    faqs: wordpressFaqItems,
  });

  return (
    <main className="relative min-h-screen bg-black">
      {jsonLd ? <JsonLdScript content={jsonLd} /> : null}
      <PageBanner
        title="WordPress"
        minHeight="100vh"
        titleClassName="font-graphik text-[22px] font-[300] leading-[1.3] text-white sm:text-[32px] sm:leading-[1.35] md:text-[50px] md:leading-[1.4] lg:text-[65px] lg:leading-[1.35] xl:text-[80px] xl:leading-[1.3] 2xl:leading-[1.25]"
      />

      <AppFigmaSections
        content={wordpressFigmaContent}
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
        items={wordpressFaqItems}
        className="!min-h-0 !py-[122px]"
        titleClassName="mx-auto mb-12 max-w-[1518px] px-5 text-left font-graphik text-[32px] font-medium leading-[42px] text-white md:text-[clamp(35px,2.604vw,50px)] md:leading-[1.28]"
      />
    </main>
  );
}
