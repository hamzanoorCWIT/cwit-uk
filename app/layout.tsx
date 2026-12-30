import type { Metadata } from "next";
import { Suspense } from "react";
import Loading from "./loading";
import "./globals.css";
import GoogleAnalytics from "@/app/components/analytics/GoogleAnalytics";
import MicrosoftClarity from "@/app/components/analytics/MicrosoftClarity";
import AppShell from "./components/providers/AppShell";
import { fetchSiteSettings } from "@/app/lib/site-settings-api";
import { getFrontendSiteUrl } from "@/app/lib/seo-url";

export const metadata: Metadata = {
  metadataBase: new URL(getFrontendSiteUrl()),
};

async function SiteShell({ children }: { children: React.ReactNode }) {
  const siteSettings = await fetchSiteSettings();
  return <AppShell siteSettings={siteSettings}>{children}</AppShell>;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="shortcut icon" href="/favicon.ico" />
      </head>
      {/* Extensions can inject body attributes before hydration (e.g. cz-shortcut-listen).
          Suppress only this element's mismatch; descendants retain hydration checks. */}
      <body suppressHydrationWarning className="antialiased bg-black text-white font-graphik">
        <GoogleAnalytics />
        <MicrosoftClarity />
        <Suspense fallback={<Loading />}>
          <SiteShell>{children}</SiteShell>
        </Suspense>
      </body>
    </html>
  );
}
