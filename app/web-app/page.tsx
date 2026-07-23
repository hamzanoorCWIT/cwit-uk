import Accordion, {
  type AccordionItem,
} from "@/app/components/sections/Accordion";
import AppFigmaSections from "@/app/components/sections/AppFigmaSections";
import ProjectContactForm from "@/app/components/sections/ProjectContactForm";
import { fetchDefaultContactFormProps } from "@/app/lib/contact-api";
import PageBanner from "@/app/components/ui/PageBanner";
import { fetchAboutProofContent } from "@/app/lib/about-proof";
import { webAppFigmaContent } from "./web-app-content";

import { buildStaticPageMetadata } from "@/app/lib/static-page-metadata";
import LandingOurWork from "@/app/components/sections/LandingOurWork";
import JsonLdScript from "@/app/components/seo/JsonLdScript";
import { buildLandingPageJsonLd } from "@/app/lib/landing-aeo";

export const revalidate = 3600;

export const metadata = buildStaticPageMetadata({
  path: "/web-app/",
  title: "Web Design & Development Company in Saudi Arabia | CWIT",
  description: "CWIT delivers custom web design and development in Saudi Arabia — fast, responsive, SEO-ready websites and web apps built to grow your business.",
});

const webAppFaqItems: AccordionItem[] = [
  {
    id: 1,
    title: "What types of websites and web applications do you build?",
    content:
      "We design and develop corporate websites, content platforms, ecommerce experiences, customer portals, booking systems, and custom web applications tailored to specific business workflows.",
  },
  {
    id: 2,
    title: "Which content management systems and frameworks do you support?",
    content:
      "Our team works with Next.js, Node.js, Wagtail, WordPress VIP, Umbraco, headless CMS platforms, and API-driven architectures. We recommend the stack based on editorial, integration, security, and scalability needs.",
  },
  {
    id: 3,
    title: "Can you redesign an existing website without losing its content?",
    content:
      "Yes. We can audit the current platform, plan content and URL migration, preserve important SEO signals, and release the redesigned experience through a controlled migration process.",
  },
  {
    id: 4,
    title: "How do you ensure website speed, accessibility, and SEO?",
    content:
      "Performance budgets, semantic markup, accessibility testing, responsive QA, metadata, structured content, and technical SEO checks are included throughout design and development.",
  },
  {
    id: 5,
    title: "Do you integrate websites with third-party business systems?",
    content:
      "Yes. We integrate websites with CRM, ERP, analytics, payment, marketing automation, search, booking, identity, and other business platforms through secure APIs.",
  },
  {
    id: 6,
    title: "Do you provide support after the website launches?",
    content:
      "We provide ongoing monitoring, maintenance, security updates, performance optimization, content support, feature development, and technical consulting after launch.",
  },
];

export default async function WebAppPage() {
  const { testimonials, clientLogos } =
    await fetchAboutProofContent("web-app");
  const contactForm = await fetchDefaultContactFormProps();

  const jsonLd = buildLandingPageJsonLd({
    path: "/web-app/",
    pageTitle: "Web Design",
    faqs: webAppFaqItems,
  });

  return (
    <main className="relative min-h-screen bg-black">
      {jsonLd ? <JsonLdScript content={jsonLd} /> : null}
      <PageBanner
        title="Web Design"
        minHeight="100vh"
        titleClassName="font-graphik text-[22px] font-[300] leading-[1.3] text-white sm:text-[32px] sm:leading-[1.35] md:text-[50px] md:leading-[1.4] lg:text-[65px] lg:leading-[1.35] xl:text-[80px] xl:leading-[1.3] 2xl:leading-[1.25]"
      />

      <AppFigmaSections
        content={webAppFigmaContent}
        testimonials={testimonials}
        clientLogos={clientLogos}
        showIndustries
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
        items={webAppFaqItems}
        className="!min-h-0 !py-[122px]"
        titleClassName="mx-auto mb-12 max-w-[1518px] px-5 text-left font-graphik text-[32px] font-medium leading-[42px] text-white md:text-[clamp(35px,2.604vw,50px)] md:leading-[1.28]"
      />
    </main>
  );
}
