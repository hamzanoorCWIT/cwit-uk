import Accordion, {
  type AccordionItem,
} from "@/app/components/sections/Accordion";
import AppFigmaSections from "@/app/components/sections/AppFigmaSections";
import ProjectContactForm from "@/app/components/sections/ProjectContactForm";
import { fetchDefaultContactFormProps } from "@/app/lib/contact-api";
import PageBanner from "@/app/components/ui/PageBanner";
import { fetchAboutProofContent } from "@/app/lib/about-proof";
import { securityAppFigmaContent } from "./security-app-content";

import { buildStaticPageMetadata } from "@/app/lib/static-page-metadata";
import LandingOurWork from "@/app/components/sections/LandingOurWork";
import JsonLdScript from "@/app/components/seo/JsonLdScript";
import { buildLandingPageJsonLd } from "@/app/lib/landing-aeo";

export const revalidate = 3600;

export const metadata = buildStaticPageMetadata({
  path: "/security-app/",
  title: "Cyber Security Consulting Company in Saudi Arabia | CWIT",
  description: "CWIT provides cyber security consulting in Saudi Arabia — protecting your systems, networks, and data with assessments, monitoring, and threat defence.",
});

const securityAppFaqItems: AccordionItem[] = [
  {
    id: 1,
    title: "What cyber security services do you provide?",
    content:
      "We provide threat assessments, vulnerability management, network and cloud hardening, security monitoring guidance, and incident response planning tailored to your business.",
  },
  {
    id: 2,
    title: "Do you work with both on-premise and cloud environments?",
    content:
      "Yes. We secure hybrid setups across on-premise infrastructure, private cloud, and public cloud platforms, with controls matched to each environment.",
  },
  {
    id: 3,
    title: "How do you start a security engagement?",
    content:
      "We begin with discovery and risk assessment, prioritize critical exposures, then deliver a practical roadmap covering remediation, hardening, and ongoing protection.",
  },
  {
    id: 4,
    title: "Can you help with compliance and audit readiness?",
    content:
      "Yes. We align security controls and documentation with common compliance needs and help prepare your teams for audits and governance reviews.",
  },
  {
    id: 5,
    title: "Do you offer ongoing monitoring and support?",
    content:
      "We can support continuous improvement through reviews, remediation support, policy updates, and readiness planning after the initial engagement.",
  },
  {
    id: 6,
    title: "Who is this service for?",
    content:
      "Our cyber security consulting suits growing businesses and enterprises in finance, healthcare, education, technology, industrial, and other regulated or high-risk sectors.",
  },
];

export default async function SecurityAppPage() {
  const { testimonials, clientLogos } =
    await fetchAboutProofContent("security-app");
  const contactForm = await fetchDefaultContactFormProps();

  const jsonLd = buildLandingPageJsonLd({
    path: "/security-app/",
    pageTitle: "Security",
    faqs: securityAppFaqItems,
  });

  return (
    <main className="relative min-h-screen bg-black">
      {jsonLd ? <JsonLdScript content={jsonLd} /> : null}
      <PageBanner
        title="Security"
        minHeight="100vh"
        titleClassName="font-graphik text-[22px] font-[300] leading-[1.3] text-white sm:text-[32px] sm:leading-[1.35] md:text-[50px] md:leading-[1.4] lg:text-[65px] lg:leading-[1.35] xl:text-[80px] xl:leading-[1.3] 2xl:leading-[1.25]"
      />

      <AppFigmaSections
        content={securityAppFigmaContent}
        testimonials={testimonials}
        clientLogos={clientLogos}
        showIndustries
        showWhyCards
      />

      <LandingOurWork />
      <ProjectContactForm
        title="Have a project? Let's talk about it!"
        figmaLayout
        contactForm={contactForm}
      />
      <Accordion
        title="FAQs"
        items={securityAppFaqItems}
        className="!min-h-0 !py-[122px]"
        titleClassName="mx-auto mb-12 max-w-[1518px] px-5 text-left font-graphik text-[32px] font-medium leading-[42px] text-white md:text-[clamp(35px,2.604vw,50px)] md:leading-[1.28]"
      />
    </main>
  );
}
