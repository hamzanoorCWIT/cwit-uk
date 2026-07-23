import Accordion, {
  type AccordionItem,
} from "@/app/components/sections/Accordion";
import AppFigmaSections from "@/app/components/sections/AppFigmaSections";
import ProjectContactForm from "@/app/components/sections/ProjectContactForm";
import { fetchDefaultContactFormProps } from "@/app/lib/contact-api";
import PageBanner from "@/app/components/ui/PageBanner";
import { fetchAboutProofContent } from "@/app/lib/about-proof";
import { logoAppFigmaContent } from "./logo-app-content";

import { buildStaticPageMetadata } from "@/app/lib/static-page-metadata";
import LandingOurWork from "@/app/components/sections/LandingOurWork";
import JsonLdScript from "@/app/components/seo/JsonLdScript";
import { buildLandingPageJsonLd } from "@/app/lib/landing-aeo";

export const revalidate = 3600;

export const metadata = buildStaticPageMetadata({
  path: "/logo-app/",
  title: "Logo Design & Brand Consulting Agency in Saudi Arabia | CWIT",
  description: "CWIT is a creative agency specialising in logo design and brand consulting in Saudi Arabia, crafting memorable identities that set your business apart.",
});

const logoAppFaqItems: AccordionItem[] = [
  {
    id: 1,
    title: "What does your logo design process look like?",
    content:
      "We start with discovery and brand strategy, explore multiple creative directions, refine the chosen mark with you, and deliver final files with clear usage guidelines.",
  },
  {
    id: 2,
    title: "How many logo concepts and revisions do I get?",
    content:
      "Every engagement includes multiple initial concepts and structured revision rounds. We iterate with you until the mark feels right, without compromising the quality of the final identity.",
  },
  {
    id: 3,
    title: "What files and formats will I receive with my logo?",
    content:
      "You receive print-ready and digital-ready packages, including vector source files, transparent PNGs, favicon sizes, and color and mono variations for every use case.",
  },
  {
    id: 4,
    title: "Can you refresh or modernize our existing logo instead of redesigning it?",
    content:
      "Yes. We can evolve your current mark, preserving the recognition you have built while improving clarity, scalability, and consistency across modern digital touchpoints.",
  },
  {
    id: 5,
    title: "Do you provide full brand identity beyond the logo?",
    content:
      "Yes. We deliver complete identity systems including color palettes, typography, stationery, packaging, social media kits, and brand guidelines your team can follow.",
  },
  {
    id: 6,
    title: "How do you make sure the logo works across all mediums?",
    content:
      "Every mark is tested at different sizes and contexts, from app icons and social avatars to signage and print, and delivered with variations built for each medium.",
  },
];

export default async function LogoAppPage() {
  const { testimonials, clientLogos } =
    await fetchAboutProofContent("logo-app");
  const contactForm = await fetchDefaultContactFormProps();

  const jsonLd = buildLandingPageJsonLd({
    path: "/logo-app/",
    pageTitle: "Logo Design",
    faqs: logoAppFaqItems,
  });

  return (
    <main className="relative min-h-screen bg-black">
      {jsonLd ? <JsonLdScript content={jsonLd} /> : null}
      <PageBanner
        title="Logo Design"
        minHeight="100vh"
        titleClassName="font-graphik text-[22px] font-[300] leading-[1.3] text-white sm:text-[32px] sm:leading-[1.35] md:text-[50px] md:leading-[1.4] lg:text-[65px] lg:leading-[1.35] xl:text-[80px] xl:leading-[1.3] 2xl:leading-[1.25]"
      />

      <AppFigmaSections
        content={logoAppFigmaContent}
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
        items={logoAppFaqItems}
        className="!min-h-0 !py-[122px]"
        titleClassName="mx-auto mb-12 max-w-[1518px] px-5 text-left font-graphik text-[32px] font-medium leading-[42px] text-white md:text-[clamp(35px,2.604vw,50px)] md:leading-[1.28]"
      />
    </main>
  );
}
