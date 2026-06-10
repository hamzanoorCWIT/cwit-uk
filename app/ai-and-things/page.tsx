import type { Metadata } from "next";
import DigitalExperienceBanner from "@/app/components/sections/DigitalExperienceBanner";
import StudioServiceCards, { StudioServiceCard } from "@/app/components/sections/StudioServiceCards";
import OurWork, { WorkItem } from "@/app/components/sections/OurWork";
import Accordion from "@/app/components/sections/Accordion";
import { fetchStudioPage, getStudioPageFields } from "@/app/lib/studio-api";
import { resolveImageUrl } from "@/app/lib/our-work-api";

export const metadata: Metadata = {
  title: "AI & Things | ClearWave",
  description:
    "Transforming your daily operations with smart solutions — AI integrations, chatbots, workflow automation, and custom AI built to perform.",
};

// Reuse the Digital Experience Studio banner background from CMS for now.
// Swap to this page's own CMS id later.
const BANNER_SOURCE_PAGE_ID = 734;

export default async function AiAndThingsPage() {
  let fields = null;
  try {
    const res = await fetchStudioPage(BANNER_SOURCE_PAGE_ID);
    fields = getStudioPageFields(res.data);
  } catch {
    fields = null;
  }

  const bannerBgUrl = fields?.studioBanner?.bannerBackgroundImage?.node?.sourceUrl;
  const resolvedBannerBg = bannerBgUrl ? resolveImageUrl(bannerBgUrl) : undefined;

  // New design — design-only placeholder content (wire to CMS later).
  const studioDetailCards: StudioServiceCard[] = [
    {
      yearLabel: "YEAR 2020",
      title: "AI Integrations",
      description:
        "AI integrated into websites, apps, workflows, dashboards, and internal systems. We connect AI capabilities where they can improve speed, response quality, decision-making, or operational efficiency.",
      industryLabel: "INDUSTRY",
      industryValue: "Education",
      ctaText: "Call To Action",
      ctaLink: "/contact-us",
      image: "/imgs/ai-card-1-new.png",
      contentMaxWidth: 665,
      backgroundImage: "/imgs/ai-card-bg.png",
      imagePosition: "right",
    },
    {
      yearLabel: "YEAR 2020",
      title: "Chatbots & AI Voice Assistants",
      description:
        "AI assistants built for customer support, lead generation, internal operations, and guided user journeys. We design assistants that are practical, controlled, and aligned with business needs.",
      industryLabel: "INDUSTRY",
      industryValue: "Education",
      ctaText: "Call To Action",
      ctaLink: "/contact-us",
      image: "/imgs/ai-card-2.png",
      imageHeight: 680,
      imageClassName: "lg:pl-[88.63px]",
      contentMaxWidth: 665,
      backgroundImage: "/imgs/ai-card-bg-2.png",
      imagePosition: "left",
    },
    {
      yearLabel: "YEAR 2020",
      title: "Custom AI Solutions",
      description:
        "Tailored AI tools built around specific business challenges. From data processing to reporting, recommendations, content workflows, and intelligent interfaces, we build AI solutions with a clear use case.",
      industryLabel: "INDUSTRY",
      industryValue: "Education",
      ctaText: "Call To Action",
      ctaLink: "/contact-us",
      image: "/imgs/digital-card-3-new.png",
      imageWidth: 1290,
      imageHeight: 1090,
      imageVAlign: "center",
      contentMaxWidth: 665,
      gradient: "linear-gradient(135deg, #2FB8A8 0%, #1C6E66 100%)",
      imagePosition: "left",
    },
    {
      yearLabel: "YEAR 2020",
      title: "Workflow Automation",
      description:
        "Automation designed to reduce repetitive work, improve accuracy, and speed up daily operations. We help businesses connect tools, data, and processes into smarter workflows.",
      industryLabel: "INDUSTRY",
      industryValue: "Education",
      ctaText: "Call To Action",
      ctaLink: "/contact-us",
      image: "/imgs/ai-card-3.png",
      imageWidth: 843,
      imageHeight: 843,
      contentMaxWidth: 665,
      borderColor: "#868686",
      gradient: "#000000",
      imagePosition: "right",
    },
  ];

  // Our Work + FAQ — design-only placeholder content (no CMS yet; wire later).
  const ourWorkTitle = "Our Work";
  const workItems: WorkItem[] = [
    {
      title: "Diglossia",
      description: "Brand identity and web experience for a modern language platform.",
      image: "/imgs/Diglossia%20thumn.jpg",
      category: "Web Design\nDevelopment",
    },
    {
      title: "Fashion Forever",
      description: "An e-commerce storefront built to convert and scale.",
      image: "/imgs/Fashion%20forever%20thumnb.jpg",
      category: "E-Commerce",
    },
    {
      title: "Felis Kitchen",
      description: "Playful brand and ordering experience for a pet food startup.",
      image: "/imgs/Felis%20THumb.jpg",
      category: "Branding",
    },
    {
      title: "Luxe Port",
      description: "A premium portfolio site with refined motion and layout.",
      image: "/imgs/Luxe%20port%20thumb.jpg",
      category: "Web Design",
    },
    {
      title: "Media World",
      description: "A content-rich platform with a scalable design system.",
      image: "/imgs/Media%20world%20thumb.jpg",
      category: "Platform",
    },
    {
      title: "Meta Studio",
      description: "An immersive studio site showcasing 3D and interaction.",
      image: "/imgs/Meta%20thumb.jpg",
      category: "Creative",
    },
  ];
  const accordionTitle = "FAQs";
  const accordionItems = [
    {
      id: 1,
      title: "What does AI & Things include?",
      content:
        "AI & Things includes AI integrations, chatbots, AI voice assistants, custom AI solutions, workflow automation, AI dashboards, AI agents, and AI-enhanced business workflows.",
    },
    {
      id: 2,
      title: "Can AI be integrated into an existing website or app?",
      content:
        "Yes. We can integrate AI into existing websites, mobile apps, web applications, internal tools, CRM systems, and operational workflows.",
    },
    {
      id: 3,
      title: "Do you build AI chatbots?",
      content:
        "Yes. We build AI chatbots and assistants for customer support, lead generation, internal knowledge support, guided journeys, and process automation.",
    },
    {
      id: 4,
      title: "What kind of workflow automation can you build?",
      content:
        "We can automate repetitive business tasks such as lead handling, reporting, notifications, data processing, form routing, customer support workflows, and internal approvals.",
    },
    {
      id: 5,
      title: "Do businesses need a custom AI solution?",
      content:
        "Not always. Some businesses need simple integrations or automation, while others need custom AI tools. We help identify the right level of AI based on the business problem, data, workflow, and expected outcome.",
    },
  ];

  return (
    <main className="min-h-screen">
      <DigitalExperienceBanner
        title="AI & Things"
        subtitle="Practical AI for Everyday Business"
        description="We help businesses use AI in ways that are useful, measurable, and connected to real workflows. From AI integrations and assistants to custom tools and automation, our work focuses on reducing manual effort and improving how teams and customers interact with digital systems."
        descriptionClassName="max-w-[1264px]"
        backgroundImage={
          resolvedBannerBg ? { src: resolvedBannerBg, alt: "Background" } : undefined
        }
      />
      <StudioServiceCards cards={studioDetailCards} />
      {workItems.length > 0 && (
        <OurWork
          title={ourWorkTitle}
          workItems={workItems}
          ctaVariant="outline"
          className="bg-black"
          showCTA={false}
        />
      )}
      {accordionItems.length > 0 && (
        <Accordion title={accordionTitle} items={accordionItems} />
      )}
    </main>
  );
}
