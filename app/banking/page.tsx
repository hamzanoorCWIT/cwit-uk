import Accordion, {
  type AccordionItem,
} from "@/app/components/sections/Accordion";
import AppFigmaSections from "@/app/components/sections/AppFigmaSections";
import ProjectContactForm from "@/app/components/sections/ProjectContactForm";
import { fetchDefaultContactFormProps } from "@/app/lib/contact-api";
import PageBanner from "@/app/components/ui/PageBanner";
import { fetchAboutProofContent } from "@/app/lib/about-proof";
import { bankingFigmaContent } from "./banking-content";

import { buildStaticPageMetadata } from "@/app/lib/static-page-metadata";
import LandingOurWork from "@/app/components/sections/LandingOurWork";
import JsonLdScript from "@/app/components/seo/JsonLdScript";
import { buildLandingPageJsonLd } from "@/app/lib/landing-aeo";

export const revalidate = 3600;

export const metadata = buildStaticPageMetadata({
  path: "/banking/",
  title: "Banking Digital Solutions Company in Saudi Arabia | CWIT",
  description: "CWIT provides banking and fintech digital solutions in Saudi Arabia — secure, scalable platforms and apps built for modern financial services.",
});

const bankingFaqItems: AccordionItem[] = [
  {
    id: 1,
    title: "What banking digital services do you offer?",
    content:
      "We cover banking websites, customer portals, digital onboarding, mobile banking experiences, payment journeys, product funnels, API integrations, and finance analytics for banks and fintechs.",
  },
  {
    id: 2,
    title: "Can you redesign an existing bank or fintech website?",
    content:
      "Yes. We can audit the current experience, improve product discovery and trust signals, migrate content carefully, and launch clearer journeys that support applications and engagement.",
  },
  {
    id: 3,
    title: "Do you build customer portals and onboarding flows?",
    content:
      "Yes. We design and develop secure portals and KYC-ready onboarding journeys that balance compliance needs with a smooth customer experience.",
  },
  {
    id: 4,
    title: "Can you support mobile banking apps?",
    content:
      "Yes. We build mobile-first banking experiences for everyday money management, product engagement, and self-serve services.",
  },
  {
    id: 5,
    title: "How do you approach security and trust in banking UX?",
    content:
      "We design access controls, clear verification steps, and reliable architectures so customers feel protected while completing important financial actions.",
  },
  {
    id: 6,
    title: "Do you provide support after launch?",
    content:
      "We offer ongoing maintenance, feature development, performance optimization, content support, and technical consulting after launch.",
  },
];

export default async function BankingPage() {
  const { testimonials, clientLogos } =
    await fetchAboutProofContent("banking");
  const contactForm = await fetchDefaultContactFormProps();

  const jsonLd = buildLandingPageJsonLd({
    path: "/banking/",
    pageTitle: "Banking",
    faqs: bankingFaqItems,
  });

  return (
    <main className="relative min-h-screen bg-black">
      {jsonLd ? <JsonLdScript content={jsonLd} /> : null}
      <PageBanner
        title="Banking"
        minHeight="100vh"
        titleClassName="font-graphik text-[22px] font-[300] leading-[1.3] text-white sm:text-[32px] sm:leading-[1.35] md:text-[50px] md:leading-[1.4] lg:text-[65px] lg:leading-[1.35] xl:text-[80px] xl:leading-[1.3] 2xl:leading-[1.25]"
      />

      <AppFigmaSections
        content={bankingFigmaContent}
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
        items={bankingFaqItems}
        className="!min-h-0 !py-[122px]"
        titleClassName="mx-auto mb-12 max-w-[1518px] px-5 text-left font-graphik text-[32px] font-medium leading-[42px] text-white md:text-[clamp(35px,2.604vw,50px)] md:leading-[1.28]"
      />
    </main>
  );
}
