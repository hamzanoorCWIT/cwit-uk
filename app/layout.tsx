import type { Metadata } from "next";
import "./globals.css";
import GoogleAnalytics from "@/app/components/analytics/GoogleAnalytics";
import MicrosoftClarity from "@/app/components/analytics/MicrosoftClarity";
import AppShell from "./components/providers/AppShell";
import { fetchSiteSettings } from "@/app/lib/site-settings-api";
import { getFrontendSiteUrl } from "@/app/lib/seo-url";

export const metadata: Metadata = {
  metadataBase: new URL(getFrontendSiteUrl()),
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteSettings = await fetchSiteSettings();
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="shortcut icon" href="/favicon.ico" />
      </head>
      <body className="antialiased bg-black text-white font-graphik">
        <GoogleAnalytics />
        <MicrosoftClarity />
        <AppShell siteSettings={siteSettings}>{children}</AppShell>
      </body>
    </html>
  );
}
