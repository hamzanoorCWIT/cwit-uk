import Accordion, {
  type AccordionItem,
} from "@/app/components/sections/Accordion";
import AppFigmaSections from "@/app/components/sections/AppFigmaSections";
import ProjectContactForm from "@/app/components/sections/ProjectContactForm";
import { fetchDefaultContactFormProps } from "@/app/lib/contact-api";
import PageBanner from "@/app/components/ui/PageBanner";
import { fetchAboutProofContent } from "@/app/lib/about-proof";
import { flutterAppFigmaContent } from "./flutter-app-content";

import { buildStaticPageMetadata } from "@/app/lib/static-page-metadata";
import LandingOurWork from "@/app/components/sections/LandingOurWork";
import JsonLdScript from "@/app/components/seo/JsonLdScript";
import { buildLandingPageJsonLd } from "@/app/lib/landing-aeo";

export const revalidate = 3600;

export const metadata = buildStaticPageMetadata({
  path: "/flutter-app/",
  title: "Flutter App Development Company in Riyadh, Saudi Arabia | CWIT",
  description: "CWIT is a top Flutter app development company in Riyadh, building high-performance cross-platform iOS and Android apps from a single codebase.",
});

const flutterAppFaqItems: AccordionItem[] = [
  {
    id: 1,
    title: "What Flutter services do you offer?",
    content:
      "We cover UI/UX design, cross-platform Flutter development, existing app migration, feature development, API and Firebase integration, QA, and ongoing maintenance.",
  },
  {
    id: 2,
    title: "Can one Flutter codebase target iOS and Android?",
    content:
      "Yes. Flutter's single codebase supports deployment across mobile platforms, and can also extend to web and desktop when the product requires it.",
  },
  {
    id: 3,
    title: "Can you migrate our existing app to Flutter?",
    content:
      "Yes. We audit the current app, plan migration in phases, preserve critical flows, and rebuild with a maintainable Flutter architecture.",
  },
  {
    id: 4,
    title: "Do you integrate Firebase and third-party APIs?",
    content:
      "Yes. We connect Flutter apps to Firebase services and REST/GraphQL APIs for auth, messaging, analytics, payments, and business systems.",
  },
  {
    id: 5,
    title: "Why choose Flutter over native development?",
    content:
      "Flutter offers a unified codebase, fast UI iteration, high performance, strong Google backing, and cost-efficient delivery across platforms.",
  },
  {
    id: 6,
    title: "Do you provide support after launch?",
    content:
      "We offer bug fixes, feature updates, store releases, dependency upgrades, and performance improvements after your Flutter app launches.",
  },
];

export default async function FlutterAppPage() {
  const { testimonials, clientLogos } =
    await fetchAboutProofContent("flutter-app");
  const contactForm = await fetchDefaultContactFormProps();

  const jsonLd = buildLandingPageJsonLd({
    path: "/flutter-app/",
    pageTitle: "Flutter App",
    faqs: flutterAppFaqItems,
  });

  return (
    <main className="relative min-h-screen bg-black">
      {jsonLd ? <JsonLdScript content={jsonLd} /> : null}
      <PageBanner
        title="Flutter App"
        minHeight="100vh"
        titleClassName="font-graphik text-[22px] font-[300] leading-[1.3] text-white sm:text-[32px] sm:leading-[1.35] md:text-[50px] md:leading-[1.4] lg:text-[65px] lg:leading-[1.35] xl:text-[80px] xl:leading-[1.3] 2xl:leading-[1.25]"
      />

      <AppFigmaSections
        content={flutterAppFigmaContent}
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
        items={flutterAppFaqItems}
        className="!min-h-0 !py-[122px]"
        titleClassName="mx-auto mb-12 max-w-[1518px] px-5 text-left font-graphik text-[32px] font-medium leading-[42px] text-white md:text-[clamp(35px,2.604vw,50px)] md:leading-[1.28]"
      />
    </main>
  );
}
