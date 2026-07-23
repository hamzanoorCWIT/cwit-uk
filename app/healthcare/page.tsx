import Accordion, {
  type AccordionItem,
} from "@/app/components/sections/Accordion";
import AppFigmaSections from "@/app/components/sections/AppFigmaSections";
import ProjectContactForm from "@/app/components/sections/ProjectContactForm";
import { fetchDefaultContactFormProps } from "@/app/lib/contact-api";
import PageBanner from "@/app/components/ui/PageBanner";
import { fetchAboutProofContent } from "@/app/lib/about-proof";
import { healthcareFigmaContent } from "./healthcare-content";

import { buildStaticPageMetadata } from "@/app/lib/static-page-metadata";
import LandingOurWork from "@/app/components/sections/LandingOurWork";
import JsonLdScript from "@/app/components/seo/JsonLdScript";
import { buildLandingPageJsonLd } from "@/app/lib/landing-aeo";

export const revalidate = 3600;

export const metadata = buildStaticPageMetadata({
  path: "/healthcare/",
  title: "Healthcare Digital Solutions Company in Saudi Arabia | CWIT",
  description: "CWIT delivers healthcare digital solutions in Saudi Arabia — secure platforms, apps, and systems that improve patient care and clinical workflows.",
});

const healthcareFaqItems: AccordionItem[] = [
  {
    id: 1,
    title: "What healthcare digital services do you offer?",
    content:
      "We cover healthcare websites, patient portals, appointment systems, telehealth experiences, provider platforms, integrations, and analytics for hospitals, clinics, and HealthTech teams.",
  },
  {
    id: 2,
    title: "Can you redesign an existing hospital or clinic website?",
    content:
      "Yes. We can audit the current site, improve service discovery and UX, migrate content carefully, and launch a clearer experience that supports bookings and patient trust.",
  },
  {
    id: 3,
    title: "Do you build patient portals and booking flows?",
    content:
      "Yes. We design and develop appointment journeys and patient-facing portals that make scheduling, communication, and follow-up easier.",
  },
  {
    id: 4,
    title: "Can you support telehealth and remote care apps?",
    content:
      "Yes. We build telehealth and remote care experiences for consultation, follow-up, and ongoing patient engagement.",
  },
  {
    id: 5,
    title: "How do you approach healthcare security and privacy?",
    content:
      "We design access controls, secure data handling, and reliable architectures so patient information stays protected throughout the digital experience.",
  },
  {
    id: 6,
    title: "Do you provide support after launch?",
    content:
      "We offer ongoing maintenance, feature development, performance optimization, content support, and technical consulting after launch.",
  },
];

export default async function HealthcarePage() {
  const { testimonials, clientLogos } =
    await fetchAboutProofContent("healthcare");
  const contactForm = await fetchDefaultContactFormProps();

  const jsonLd = buildLandingPageJsonLd({
    path: "/healthcare/",
    pageTitle: "Healthcare",
    faqs: healthcareFaqItems,
  });

  return (
    <main className="relative min-h-screen bg-black">
      {jsonLd ? <JsonLdScript content={jsonLd} /> : null}
      <PageBanner
        title="Healthcare"
        minHeight="100vh"
        titleClassName="font-graphik text-[22px] font-[300] leading-[1.3] text-white sm:text-[32px] sm:leading-[1.35] md:text-[50px] md:leading-[1.4] lg:text-[65px] lg:leading-[1.35] xl:text-[80px] xl:leading-[1.3] 2xl:leading-[1.25]"
      />

      <AppFigmaSections
        content={healthcareFigmaContent}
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
        items={healthcareFaqItems}
        className="!min-h-0 !py-[122px]"
        titleClassName="mx-auto mb-12 max-w-[1518px] px-5 text-left font-graphik text-[32px] font-medium leading-[42px] text-white md:text-[clamp(35px,2.604vw,50px)] md:leading-[1.28]"
      />
    </main>
  );
}
