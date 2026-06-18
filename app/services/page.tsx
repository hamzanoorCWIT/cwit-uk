import type { Metadata } from "next";
import DigitalExperienceBanner from "@/app/components/sections/DigitalExperienceBanner";
import ServicesShowcase, { ShowcaseCard } from "@/app/components/sections/ServicesShowcase";
import OurWork, { WorkItem } from "@/app/components/sections/OurWork";
import Accordion from "@/app/components/sections/Accordion";
import FullScaleSolutions, { SolutionItem } from "@/app/components/sections/FullScaleSolutions";
import { fetchStudioPage, getStudioPageFields } from "@/app/lib/studio-api";
import { resolveImageUrl } from "@/app/lib/our-work-api";

export const metadata: Metadata = {
  title: "Our Services | ClearWave",
  description:
    "ClearWave, one of the best agencies in Dubai, we design and develop websites, e-commerce platforms, and digital experiences crafted to captivate, built to perform, and ready to grow.",
};

// Reuse the Digital Experience Studio banner background from CMS for now so the
// banner matches the digital page exactly. Swap to this page's own CMS id later.
const BANNER_SOURCE_PAGE_ID = 734;

export default async function ServicesPage() {
  let fields = null;
  try {
    const res = await fetchStudioPage(BANNER_SOURCE_PAGE_ID);
    fields = getStudioPageFields(res.data);
  } catch {
    fields = null;
  }

  const bannerBgUrl = fields?.studioBanner?.bannerBackgroundImage?.node?.sourceUrl;
  const resolvedBannerBg = bannerBgUrl ? resolveImageUrl(bannerBgUrl) : undefined;

  // Our Work + FAQ — design-only placeholder content (no CMS yet; wire later).
  const ourWorkTitle = "Our Work";
  const workItems: WorkItem[] = [
    {
      title: "Whiskas",
      description: "Interactive Cat Game.",
      image: "/imgs/whiskas%20thumb.jpg",
      category: "INTERACTIVE\nGAME",
    },
    {
      title: "M&M's",
      description: "Interactive Brand Experience",
      image: "/imgs/mnms%20thumb.jpg",
      category: "INTERACTIVE\nCAMPAIGN",
    },
    {
      title: "Recycle For Future",
      description: "Sustainable Future Initiative",
      image: "/imgs/Recycle%20for%20future%20thumb.jpg",
      category: "Web Design\nDevelopment",
    },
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
      title: "What services does ClearWave offer?",
      content:
        "ClearWave offers website design, web development, mobile app development, web application development, e-commerce solutions, UI/UX design, branding, SEO, SEM, AIO, AI automation, system integrations, cloud infrastructure, analytics, and performance marketing services.",
    },
    {
      id: 2,
      title: "Is ClearWave a website design company in Dubai?",
      content:
        "Yes. ClearWave provides website design and web development services in Dubai, while also supporting businesses with mobile applications, web applications, e-commerce platforms, branding, SEO, AI automation, and digital growth services.",
    },
    {
      id: 3,
      title: "Do you build web applications and mobile applications?",
      content:
        "Yes. We design and develop web applications, mobile apps, CRM platforms, CMS solutions, dashboards, and integrated systems tailored to business workflows and customer experiences.",
    },
    {
      id: 4,
      title: "Do you offer AI automation services?",
      content:
        "Yes. We help businesses apply AI through chatbots, AI voice assistants, workflow automation, AI integrations, reporting dashboards, and custom AI solutions designed around practical business needs.",
    },
    {
      id: 5,
      title: "Do you provide SEO, SEM, and AIO services?",
      content:
        "Yes. We provide SEO, SEM, and AIO services focused on search visibility, paid performance, and AI-powered discovery. Our approach combines technical optimisation, content structure, analytics, and campaign performance.",
    },
    {
      id: 6,
      title: "Can you support hosting, cloud infrastructure, and post-launch maintenance?",
      content:
        "Yes. We support hosting, cloud infrastructure, performance monitoring, maintenance, updates, optimisation, and ongoing improvements after launch.",
    },
    {
      id: 7,
      title: "Can you create multilingual websites for Arabic and English audiences?",
      content:
        "Yes. We design and develop multilingual websites with proper structure, right-to-left layout support, and SEO considerations for Arabic and English content.",
    },
    {
      id: 8,
      title: "Do you work with startups as well as established businesses?",
      content:
        "Yes. Our work supports early-stage startups, growing companies, and enterprise-level businesses through flexible engagement models and scalable digital solutions.",
    },
  ];

  // Full Scale of Solutions — sample/placeholder content (icons later).
  const solutionItems: SolutionItem[] = [
    { type: "label", text: "Web Services" },
    { type: "pill", text: "Corporate Websites" },
    { type: "pill", text: "E-Commerce" },
    { type: "pill", text: "Marketplace" },
    { type: "pill", text: "CRM, CMS" },
    { type: "pill", text: "Product Design" },
    { type: "pill", text: "Wireframes" },
    { type: "pill", text: "User Experience" },
    { type: "pill", text: "Wireframes & User testing" },
    { type: "pill", text: "Landing Page" },
    { type: "label", text: "Development Services" },
    { type: "pill", text: "Mobile App" },
    { type: "pill", text: "Web App" },
    { type: "pill", text: "Custom App" },
    { type: "pill", text: "Android" },
    { type: "pill", text: "Prototyping" },
    { type: "pill", text: "SaaS" },
    { type: "pill", text: "Dashboard" },
    { type: "pill", text: "User flows and journey" },
    { type: "pill", text: "iOS" },
    { type: "pill", text: "Mac OS" },
    { type: "pill", text: "Gamification & Retention" },
    { type: "pill", text: "Back-end Development" },
    { type: "pill", text: "Front-end Development" },
    { type: "pill", text: "IPO Consultancy (digital)" },
    { type: "pill", text: "Shopify Development" },
    { type: "pill", text: "Wordpress Development" },
    { type: "pill", text: "Custom Web Development" },
    { type: "pill", text: "Flutter Development" },
    { type: "pill", text: "Webflow Development" },
    { type: "pill", text: "WooCommerce Development" },
    { type: "pill", text: "React Development" },
    { type: "label", text: "Branding & Identity" },
    { type: "pill", text: "Brand identity" },
    { type: "pill", text: "Voice and tone" },
    { type: "pill", text: "Brand strategy" },
    { type: "pill", text: "Brandbook" },
    { type: "pill", text: "Pitch Deck" },
    { type: "pill", text: "Brand style guides" },
    { type: "pill", text: "Market research & positioning" },
    { type: "pill", text: "Investor Deck" },
    { type: "pill", text: "Product Demo Videos" },
    { type: "label", text: "Growth & Marketing" },
    { type: "pill", text: "AIO" },
    { type: "pill", text: "SEO & SEM" },
    { type: "pill", text: "Logo Design" },
    { type: "pill", text: "Visual identity" },
    { type: "pill", text: "Social Media Assets" },
    { type: "pill", text: "Video Production" },
    { type: "pill", text: "Investor Deck" },
    { type: "pill", text: "Email Marketing" },
    { type: "label", text: "AI and things" },
    { type: "pill", text: "AI Agents" },
    { type: "pill", text: "AI Chat Bots" },
    { type: "pill", text: "AI Chat Assistants" },
    { type: "pill", text: "AI Workflow Enhancemnt" },
    { type: "pill", text: "LLM Development" },
    { type: "pill", text: "AI Dashboards" },
    { type: "pill", text: "AI Integrations" },
    { type: "pill", text: "AI Data processing and reporting" },
  ];

  // Sample/placeholder content — swap to CMS later.
  const showcaseCards: ShowcaseCard[] = [
    {
      title: "Website Design & Development",
      description: "Design experiences that feel effortless, premium, and built to win loyalty.",
      image: "/imgs/digital-card-1.png",
      imageHeight: 417,
      backgroundImage: "/imgs/digital-card-bg.png",
      href: "#",
      tall: true,
    },
    {
      title: "Landing Page Design",
      description: "Turn first impressions into momentum with landing pages built to convert.",
      image: "/imgs/digital-card-2.png",
      imageHeight: 289.98,
      imageFit: "contain",
      imagePosition: "left",
      contentPosition: "center-right",
      backgroundImage: "/imgs/digital-card-2-bg.png",
      href: "#",
    },
    {
      title: "Prototyping / User Testing",
      description: "Validating ideas through rapid testing, feedback, and iteration.",
      image: "/imgs/digital-card-3-new.png",
      imageHeight: 259.83,
      imageFit: "contain",
      imagePosition: "top-left",
      contentPosition: "center-right",
      contentClassName: "lg:w-[60%] lg:translate-x-4",
      gradient: "linear-gradient(270deg, #BF2378 0%, #D4579B 100%)",
      href: "#",
    },
    {
      title: "UI/UX, Design System",
      description: "Creating intuitive interfaces and scalable systems built for consistency.",
      image: "/imgs/digital-card-4.png",
      imageHeight: 347.19,
      imageWidth: 622.22,
      imagePosition: "center",
      imageFit: "contain",
      backgroundImage: "/imgs/digital-card-4-bg.jpg",
      tall: true,
      href: "#",
    },
  ];

  // Application Development Studio — sample/placeholder content (images later).
  const appShowcaseCards: ShowcaseCard[] = [
    {
      title: "Web Applications, CRM, CMS",
      description: "Building and integrating scalable platforms tailored to your workflows and operations.",
      backgroundImage: "/imgs/application-card-bg.jpg",
      image: "/imgs/application-card-1.png",
      imageWidth: 476,
      imageHeight: 328.44,
      imagePosition: "top",
      contentPosition: "bottom-left",
      tall: true,
      href: "#",
    },
    {
      title: "Mobile App Development",
      description: "Beautiful mobile apps that drive engagement, trust, and everyday habit.",
      image: "/imgs/application-card-2.png",
      imageFit: "contain",
      imagePosition: "bottom",
      backgroundImage: "/imgs/application-card-bg-2.jpg",
      tall: true,
      href: "#",
    },
    {
      title: "E-commerce Solutions",
      description: "Online shopping experiences built for performance, conversion, and scale.",
      image: "/imgs/application-card-3.png",
      imageFit: "contain",
      imagePosition: "left",
      contentPosition: "center-right",
      gradient: "#000000",
      href: "#",
    },
    {
      title: "Cloud / Infrastructure",
      description: "Deploying secure infrastructure built for performance and reliability.",
      image: "/imgs/application-card-4.png",
      imageFit: "contain",
      imagePosition: "left",
      contentPosition: "center-right",
      gradient: "#000000",
      href: "#",
    },
  ];

  // Growth & Branding Studio — sample/placeholder content (images later).
  const growthShowcaseCards: ShowcaseCard[] = [
    {
      title: "SEO, SEM, AIO",
      description: "Driving visibility across search, ads, and AI-powered discovery.",
      image: "/imgs/growth-card-1.png",
      imageFit: "contain",
      imagePosition: "left",
      contentPosition: "center-right",
      backgroundImage: "/imgs/growth-card-bg.png",
      href: "#",
    },
    {
      title: "Analytics & Reporting",
      description: "Turning performance data into actionable business insights.",
      image: "/imgs/digital-card-3-new.png",
      imageFit: "contain",
      imagePosition: "left",
      contentPosition: "center-right",
      backgroundImage: "/imgs/growth-card-bg-2.png",
      href: "#",
    },
    {
      title: "Branding, Identity & Strategy",
      description: "Building brands that feel clear, memorable, and built to last.",
      image: "/imgs/growth-card-2.png",
      imageWidth: 462,
      imageHeight: 383,
      imageFit: "contain",
      imagePosition: "bottom-right",
      backgroundImage: "/imgs/growth-card-bg-3.png",
      tall: true,
      href: "#",
    },
    {
      title: "Performance Campaigns",
      description: "Running data-driven campaigns focused on measurable business growth.",
      image: "/imgs/growth-card-3.png",
      imageWidth: 622.22,
      imageHeight: 459.08,
      imageFit: "contain",
      imagePosition: "bottom",
      gradient: "#000000",
      contentPosition: "top-center",
      tall: true,
      href: "#",
    },
  ];

  // AI & Things — sample/placeholder content (images later).
  const aiShowcaseCards: ShowcaseCard[] = [
    {
      title: "AI Integrations",
      description: "Integrating AI into websites, apps, workflows, and internal systems.",
      descriptionMaxWidth: 192,
      image: "/imgs/ai-card-1.png",
      imageHeight: 441,
      imageWidth: 260,
      imageFit: "contain",
      imagePosition: "bottom-right",
      imageClassName: "lg:right-10",
      // Push the text down so its top aligns with the overlay image's top
      // (card is 564px tall, image 441px from bottom → top at 123px; minus p-8).
      contentClassName: "lg:mt-[91px]",
      backgroundImage: "/imgs/ai-card-bg.png",
      tall: true,
      href: "#",
    },
    {
      title: "Chatbots & AI Voice Assistants",
      description: "Customer support, lead generation, and internal bots built for real use cases.",
      descriptionMaxWidth: 255,
      image: "/imgs/ai-card-2.png",
      imageHeight: 306,
      imageLeft: 32,
      imageFit: "contain",
      imagePosition: "bottom-left",
      imageOverflow: true,
      contentPosition: "center-right",
      contentClassName: "lg:pl-8",
      // gradient: "linear-gradient(135deg, #4B2E83 0%, #2A1A52 100%)",
      backgroundImage: "/imgs/ai-card-bg-2.png",
      href: "#",
    },
    {
      title: "Workflow Automation",
      description: "Automating repetitive tasks to improve speed and efficiency.",
      descriptionMaxWidth: 285.23,
      image: "/imgs/digital-card-3-new.png",
      imageFit: "contain",
      imagePosition: "left",
      contentPosition: "center-right",
      contentClassName: "lg:-translate-x-8",
      gradient: "linear-gradient(270deg, #23A8BF 0%, #57D4C7 100%)",
      href: "#",
    },
    {
      title: "Custom AI Solutions",
      description: "Tailored AI tools for specific business needs.",
      descriptionMaxWidth: 273.37,
      image: "/imgs/ai-card-3.png",
      imageFit: "contain",
      imagePosition: "center",
      gradient: "#000000",
      tall: true,
      href: "#",
    },
  ];

  return (
    <main className="min-h-screen">
      <DigitalExperienceBanner
        title="Our Services"
        subtitle="Digital Experiences That Inspire and Perform"
        description="ClearWave brings together strategy, design, development, AI, and growth to create digital experiences that perform across web, mobile, and emerging platforms. From website design and web development in Dubai to mobile apps, e-commerce platforms, branding, SEO, and automation, our services are built around what modern businesses need to launch, scale, and stay relevant."
        descriptionClassName="max-w-[1264px] font-gilroy"
        backgroundImage={
          resolvedBannerBg
            ? { src: resolvedBannerBg, alt: "Background" }
            : undefined
        }
      />
      <ServicesShowcase
        title={
          <>
            <span
              className="block w-fit bg-clip-text text-transparent leading-[1.2] pb-[0.12em]"
              style={{
                backgroundImage: "url('/imgs/digital-word-bg.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
            >
              Digital
            </span>
            <span className="block">Experience Studio</span>
          </>
        }
        description="Delivering digital experiences that feel clear, intuitive, and built around real user behaviour."
        ctaText="Call To Action"
        ctaLink="/digital-experience-studio"
        cards={showcaseCards}
      />
      <ServicesShowcase
        title={
          <>
            <span
              className="block w-fit bg-clip-text text-transparent leading-[1.2] pb-[0.12em]"
              style={{
                backgroundImage: "url('/imgs/digital-word-bg.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
            >
              Application
            </span>
            <span className="block">Development Studio</span>
          </>
        }
        description="Building scalable digital platforms for growing businesses, operational teams, and customer-facing products."
        ctaText="Call To Action"
        ctaLink="/application-development-studio"
        cards={appShowcaseCards}
      />
      <ServicesShowcase
        title={
          <>
            <span className="block">
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: "url('/imgs/digital-word-bg.png')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                }}
              >
                Growth
              </span>{" "}
              &
            </span>
            <span className="block">Branding Studio</span>
          </>
        }
        description="Creating visibility, stronger positioning, and measurable digital growth."
        ctaText="Call To Action"
        ctaLink="/growth-branding-studio"
        cards={growthShowcaseCards}
      />
      <ServicesShowcase
        title={
          <>
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: "url('/imgs/digital-word-bg.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
            >
              AI
            </span>{" "}
            & Things
          </>
        }
        description="Transforming daily operations with smart, practical AI solutions."
        ctaText="Call To Action"
        ctaLink="/ai-and-things"
        cards={aiShowcaseCards}
      />
      {workItems.length > 0 && (
        <OurWork
          title={ourWorkTitle}
          workItems={workItems}
          ctaVariant="outline"
          className="bg-black mt-32 md:mt-48 lg:mt-64"
          showCTA={false}
        />
      )}
      <FullScaleSolutions
        title={
          <>
            Full Scale of{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: "url('/imgs/digital-word-bg.png')",
                backgroundSize: "cover",
                backgroundPosition: "center-left",
                backgroundRepeat: "no-repeat",
              }}
            >
              solutions
            </span>
          </>
        }
        items={solutionItems}
      />
      {accordionItems && accordionItems.length > 0 && (
        <Accordion title={accordionTitle} items={accordionItems} />
      )}
    </main>
  );
}
