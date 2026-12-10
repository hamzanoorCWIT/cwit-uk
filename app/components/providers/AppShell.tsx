"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import Header from "@/app/components/ui/Header";
import Footer from "@/app/components/sections/Footer";
import FigmaHomeGetStarted from "@/app/components/sections/FigmaHomeGetStarted";
import { USE_COMPACT_FOOTER } from "@/app/components/sections/footer-config";
import WhatsAppButton from "@/app/components/ui/WhatsAppButton";
import SmoothScrollProvider from "./SmoothScrollProvider";
import type { SiteSettings } from "@/app/lib/site-settings-api";


const WhatsAppChat = dynamic(() => import("@/app/components/ui/WhatsAppChat"));

interface AppShellProps {
  children: React.ReactNode;
  siteSettings: SiteSettings;
}

function isWorkDetailsPage(pathname: string) {
  return (
    /^\/portfolio\/[^/]+/.test(pathname) ||
    /^\/work-details\/[^/]+/.test(pathname)
  );
}

function usesPageSpecificFooter(pathname: string) {
  return pathname.startsWith("/services/ai-and-things");
}

export default function AppShell({ children, siteSettings }: AppShellProps) {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [hasOpenedChat, setHasOpenedChat] = useState(false);
  const pathname = usePathname();
  const pageSpecificFooter = usesPageSpecificFooter(pathname ?? "");
  const showGetStarted =
    USE_COMPACT_FOOTER &&
    !pageSpecificFooter &&
    !isWorkDetailsPage(pathname ?? "") &&
    ![
      "/mobile-app",
      "/web-app",
      "/logo-app",
      "/seo-app",
      "/security-app",
      "/marketing-app",
      "/salesforce",
      "/ecommerce-app",
      "/wordpress",
      "/react",
      "/flutter-app",
      "/real-estate",
      "/education",
      "/healthcare",
      "/retail-ecommerce",
      "/banking",
      "/digital-solutions",
      "/privacy-policy",
      "/information-security-policy",
      "/terms-and-conditions",
      "/packages",
    ].some((route) => (pathname ?? "").startsWith(route));

  return (
    <SmoothScrollProvider>
      <Header settings={siteSettings.header} />
      <WhatsAppButton onClick={() => {
        setHasOpenedChat(true);
        setIsChatOpen((open) => !open);
      }} />
      {hasOpenedChat ? (
        <WhatsAppChat isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      ) : null}
      {children}
      {showGetStarted ? <FigmaHomeGetStarted /> : null}
      {/* Existing shared footer is commented out for page-specific Figma footer routes. */}
      {pageSpecificFooter ? null : <Footer settings={siteSettings.footer} />}
    </SmoothScrollProvider>
  );
}
