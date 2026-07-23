import Accordion, {
  type AccordionItem,
} from "@/app/components/sections/Accordion";
import AppFigmaSections from "@/app/components/sections/AppFigmaSections";
import ProjectContactForm from "@/app/components/sections/ProjectContactForm";
import { fetchDefaultContactFormProps } from "@/app/lib/contact-api";
import PageBanner from "@/app/components/ui/PageBanner";
import { fetchAboutProofContent } from "@/app/lib/about-proof";
import { realEstateFigmaContent } from "./real-estate-content";

import { buildStaticPageMetadata } from "@/app/lib/static-page-metadata";
import LandingOurWork from "@/app/components/sections/LandingOurWork";
import JsonLdScript from "@/app/components/seo/JsonLdScript";
import { buildLandingPageJsonLd } from "@/app/lib/landing-aeo";

export const revalidate = 3600;

export const metadata = buildStaticPageMetadata({
  path: "/real-estate/",
  title: "Real Estate Digital Solutions in Saudi Arabia | CWIT",
  description: "CWIT empowers the real estate industry with cutting-edge digital solutions — portals, apps, and platforms that streamline sales and property management.",
});

const realEstateFaqItems: AccordionItem[] = [
  {
    id: 1,
    title: "What real estate digital services do you offer?",
    content:
      "We cover property websites, listing platforms, CRM development, lead capture, virtual tours, mobile apps, maps integrations, and marketing systems for developers, brokerages, and PropTech teams.",
  },
  {
    id: 2,
    title: "Can you build a property listing portal?",
    content:
      "Yes. We design and develop searchable listing experiences with filters, maps, detail pages, and inquiry workflows tailored to your inventory and audience.",
  },
  {
    id: 3,
    title: "Do you integrate CRM for real estate agents?",
    content:
      "Yes. We connect websites and apps to CRM workflows so leads are captured, assigned, nurtured, and tracked through the sales process.",
  },
  {
    id: 4,
    title: "Can you add virtual tours and rich media?",
    content:
      "Yes. We integrate galleries, 360 tours, video, and immersive viewing experiences that help buyers explore properties remotely.",
  },
  {
    id: 5,
    title: "Do you support both residential and commercial projects?",
    content:
      "Yes. We build digital solutions for residential, luxury, commercial, and mixed-use real estate brands across Saudi Arabia and beyond.",
  },
  {
    id: 6,
    title: "Do you provide support after launch?",
    content:
      "We offer ongoing maintenance, feature updates, performance optimization, content support, and technical consulting after launch.",
  },
];

export default async function RealEstatePage() {
  const { testimonials, clientLogos } =
    await fetchAboutProofContent("real-estate");
  const contactForm = await fetchDefaultContactFormProps();

  const jsonLd = buildLandingPageJsonLd({
    path: "/real-estate/",
    pageTitle: "Real Estate",
    faqs: realEstateFaqItems,
  });

  return (
    <main className="relative min-h-screen bg-black">
      {jsonLd ? <JsonLdScript content={jsonLd} /> : null}
      <PageBanner
        title="Real Estate"
        minHeight="100vh"
        titleClassName="font-graphik text-[22px] font-[300] leading-[1.3] text-white sm:text-[32px] sm:leading-[1.35] md:text-[50px] md:leading-[1.4] lg:text-[65px] lg:leading-[1.35] xl:text-[80px] xl:leading-[1.3] 2xl:leading-[1.25]"
      />

      <AppFigmaSections
        content={realEstateFigmaContent}
        testimonials={testimonials}
        clientLogos={clientLogos}
        showWhyCards
        showTechnologies
        showAugmentedSection
        realEstateSpacing
      />

      <LandingOurWork />
      <ProjectContactForm
        title="Have a project? Let's talk about it!"
        figmaLayout
        contactForm={contactForm}
      />
      <Accordion
        title="FAQs"
        items={realEstateFaqItems}
        className="!min-h-0 !py-[122px]"
        titleClassName="mx-auto mb-12 max-w-[1518px] px-5 text-left font-graphik text-[32px] font-medium leading-[42px] text-white md:text-[clamp(35px,2.604vw,50px)] md:leading-[1.28]"
      />
    </main>
  );
}
