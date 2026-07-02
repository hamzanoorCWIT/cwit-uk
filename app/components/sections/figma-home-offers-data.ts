import type { StudioServiceCard } from "./StudioServiceCards";
import type { OfferCard } from "./FigmaHomeOffersCarousel";
import {
  aiAndThingsStudioCards,
  applicationDevelopmentStudioCards,
  digitalExperienceStudioCards,
  growthBrandingStudioCards,
} from "@/app/lib/studio-detail-cards";

export type OfferModalContent = {
  bannerTitle: string;
  bannerSubtitle?: string;
  bannerDescription: string;
  backgroundImage?: string;
  videoSrc?: string;
  detailCards: StudioServiceCard[];
};

const OFFER_KIND_STUDIO_TITLE: Record<string, string> = {
  web: "Website Design & Development",
  "landing-page": "Landing Page Design",
  prototyping: "Prototyping / User Testing",
  uiux: "UI/UX, Design System",
  ai: "Custom AI Solutions",
  integrations: "AI Integrations",
  chatbots: "Chatbots & AI Voice Assistants",
  workflow: "Workflow Automation",
  app: "Web Applications, CRM, CMS",
  mobile: "Mobile App Development",
  ecommerce: "E-commerce Solutions",
  cloud: "Cloud / Infrastructure",
  brand: "Branding, Identity & Strategy",
  seo: "SEO, SEM, AIO",
  analytics: "Analytics & Reporting",
  performance: "Performance Campaigns",
};

const ALL_STUDIO_CARDS: StudioServiceCard[] = [
  ...digitalExperienceStudioCards,
  ...applicationDevelopmentStudioCards,
  ...growthBrandingStudioCards,
  ...aiAndThingsStudioCards,
];

function findStudioCardByTitle(title: string): StudioServiceCard | undefined {
  return ALL_STUDIO_CARDS.find((card) => card.title === title);
}

export function getOfferModalContent(card: OfferCard): OfferModalContent {
  const studioTitle = OFFER_KIND_STUDIO_TITLE[card.kind];
  const detailCard = studioTitle ? findStudioCardByTitle(studioTitle) : undefined;

  if (detailCard) {
    return {
      bannerTitle: detailCard.title,
      bannerDescription: detailCard.description || card.description,
      backgroundImage:
        typeof detailCard.backgroundImage === "string" ? detailCard.backgroundImage : card.background,
      detailCards: [detailCard],
    };
  }

  return {
    bannerTitle: card.title,
    bannerDescription: card.description,
    backgroundImage: card.background,
    detailCards: [
      {
        yearLabel: "YEAR 2020",
        title: card.title,
        description: card.description,
        industryLabel: "INDUSTRY",
        industryValue: "Education",
        ctaText: "Call To Action",
        ctaLink: "/contact-us",
        image: card.art,
        imageWidth: 820.45,
        imageHeight: 549.69,
        contentMaxWidth: 665,
        backgroundImage: card.background,
        imagePosition: "right",
      },
    ],
  };
}

export const offerColumns: OfferCard[][] = [
  // Digital Experience Studio
  [
    {
      kind: "web",
      title: "Website Design & Development",
      description: "Design experiences that feel effortless, premium, and built to win loyalty.",
      background: "/figma-home/offer-web-bg.png",
      art: "/figma-home/offer-web-device.png",
    },
  ],
  [
    {
      kind: "ai",
      title: "Custom AI Solutions",
      description: "Tailored AI tools for specific business needs.",
      background: "/figma-home/offer-ai-bg.png",
      art: "/figma-home/offer-ai-orb.png",
    },
  ],
  [
    {
      kind: "landing-page",
      title: "Landing Page Design",
      description: "Turn first impressions into momentum with landing pages built to convert.",
      background: "/imgs/digital-card-2-bg.png",
      art: "/imgs/digital-card-2.png",
    },
  ],
  [
    {
      kind: "prototyping",
      title: "Prototyping / User Testing",
      description: "Validating ideas through rapid testing, feedback, and iteration.",
      background: "/imgs/digital-card-4-bg.jpg",
      art: "/imgs/digital-card-4-new.png",
    },
  ],
  [
    {
      kind: "uiux",
      title: "UI/UX, Design System",
      description: "Creating intuitive interfaces and scalable systems built for consistency.",
      background: "/imgs/digital-card-3-bg.png",
      art: "/imgs/digital-card-3-new.png",
    },
  ],
  // Application Development Studio
  [
    {
      kind: "app",
      title: "Web Applications, CRM, CMS",
      description: "Building and integrating scalable platforms tailored to your workflows and operations.",
      background: "/figma-home/offer-app-bg.png",
      art: "/figma-home/offer-app-screen.png",
    },
  ],
  [
    {
      kind: "mobile",
      title: "Mobile App Development",
      description: "Beautiful mobile apps that drive engagement, trust, and everyday habit.",
      background: "/figma-home/offer-mobile-bg.png",
      art: "/figma-home/offer-mobile-phone.png",
    },
  ],
  [
    {
      kind: "ecommerce",
      title: "E-commerce Solutions",
      description: "Online shopping experiences built for performance, conversion, and scale.",
      art: "/figma-home/offer-ecommerce.png",
      mini: true,
    },
    {
      kind: "cloud",
      title: "Cloud / Infrastructure",
      description: "Deploying secure infrastructure built for performance and reliability.",
      background: "/figma-home/offer-cloud-bg.png",
      art: "/figma-home/offer-cloud-art.png",
      mini: true,
    },
  ],
  // Growth & Branding Studio
  [
    {
      kind: "brand",
      title: "Branding, Identity & Strategy",
      description: "Building brands that feel clear, memorable, and built to last.",
      background: "/figma-home/offer-brand-bg.png",
      art: "/figma-home/offer-brand-object.png",
    },
  ],
  [
    {
      kind: "seo",
      title: "SEO, SEM, AIO",
      description: "Driving visibility across search, ads, and AI-powered discovery.",
      background: "/figma-home/offer-seo-bg.png",
      art: "/figma-home/offer-seo-art.png",
      mini: true,
    },
    {
      kind: "analytics",
      title: "Analytics & Reporting",
      description: "Turning performance data into actionable business insights.",
      background: "/imgs/growth-card-bg-2.png",
      art: "/imgs/digital-card-3-new.png",
      mini: true,
    },
  ],
  [
    {
      kind: "performance",
      title: "Performance Campaigns",
      description: "Running data-driven campaigns focused on measurable business growth.",
      art: "/imgs/growth-card-3.png",
      mini: true,
    },
  ],
  // AI & Things
  [
    {
      kind: "integrations",
      title: "AI Integrations",
      description: "Integrating AI into websites, apps, workflows.",
      background: "/figma-home/offer-integrations-bg.png",
      art: "/figma-home/offer-integrations-art.png",
    },
  ],
  [
    {
      kind: "chatbots",
      title: "Chatbots & AI Voice Assistants",
      description: "Customer support, lead generation, internal bots.",
      background: "/imgs/ai-card-bg-2.png",
      art: "/imgs/ai-card-2.png",
      mini: true,
    },
    {
      kind: "workflow",
      title: "Workflow Automation",
      description: "Automating repetitive tasks to improve speed and efficiency.",
      mini: true,
    },
  ],
];
