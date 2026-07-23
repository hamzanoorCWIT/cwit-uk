import Accordion, {
  type AccordionItem,
} from "@/app/components/sections/Accordion";
import AppFigmaSections from "@/app/components/sections/AppFigmaSections";
import ProjectContactForm from "@/app/components/sections/ProjectContactForm";
import { fetchDefaultContactFormProps } from "@/app/lib/contact-api";
import PageBanner from "@/app/components/ui/PageBanner";
import { fetchAboutProofContent } from "@/app/lib/about-proof";
import { educationFigmaContent } from "./education-content";

import { buildStaticPageMetadata } from "@/app/lib/static-page-metadata";
import LandingOurWork from "@/app/components/sections/LandingOurWork";
import JsonLdScript from "@/app/components/seo/JsonLdScript";
import { buildLandingPageJsonLd } from "@/app/lib/landing-aeo";

export const revalidate = 3600;

export const metadata = buildStaticPageMetadata({
  path: "/education/",
  title: "Education Digital Solutions Company in Saudi Arabia | CWIT",
  description: "CWIT builds digital solutions for the education sector in Saudi Arabia — e-learning platforms, apps, and systems that modernise teaching and learning.",
});

const educationFaqItems: AccordionItem[] = [
  {
    id: 1,
    title: "What education digital services do you offer?",
    content:
      "We cover institutional websites, learning platforms, student portals, admissions journeys, online course experiences, and integrations for schools, universities, institutes, and EdTech brands.",
  },
  {
    id: 2,
    title: "Can you redesign an existing school or university website?",
    content:
      "Yes. We can audit the current site, improve information architecture and UX, migrate content carefully, and launch a clearer experience that supports enrollment and engagement.",
  },
  {
    id: 3,
    title: "Do you build student portals and admissions flows?",
    content:
      "Yes. We design and develop enrollment journeys and student-facing portals that reduce friction for applicants, students, parents, and staff.",
  },
  {
    id: 4,
    title: "Can you support online learning platforms?",
    content:
      "Yes. We build e-learning and course discovery experiences with clear content structure, progress tracking, and conversion-ready UX.",
  },
  {
    id: 5,
    title: "Who is this service for?",
    content:
      "Our education solutions suit universities, K-12 schools, training institutes, online learning providers, research centers, and EdTech product teams.",
  },
  {
    id: 6,
    title: "Do you provide support after launch?",
    content:
      "We offer ongoing maintenance, content support, feature development, performance optimization, and technical consulting after launch.",
  },
];

export default async function EducationPage() {
  const { testimonials, clientLogos } =
    await fetchAboutProofContent("education");
  const contactForm = await fetchDefaultContactFormProps();

  const jsonLd = buildLandingPageJsonLd({
    path: "/education/",
    pageTitle: "Education",
    faqs: educationFaqItems,
  });

  return (
    <main className="relative min-h-screen bg-black">
      {jsonLd ? <JsonLdScript content={jsonLd} /> : null}
      <PageBanner
        title="Education"
        minHeight="100vh"
        titleClassName="font-graphik text-[22px] font-[300] leading-[1.3] text-white sm:text-[32px] sm:leading-[1.35] md:text-[50px] md:leading-[1.4] lg:text-[65px] lg:leading-[1.35] xl:text-[80px] xl:leading-[1.3] 2xl:leading-[1.25]"
      />

      <AppFigmaSections
        content={educationFigmaContent}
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
        items={educationFaqItems}
        className="!min-h-0 !py-[122px]"
        titleClassName="mx-auto mb-12 max-w-[1518px] px-5 text-left font-graphik text-[32px] font-medium leading-[42px] text-white md:text-[clamp(35px,2.604vw,50px)] md:leading-[1.28]"
      />
    </main>
  );
}
