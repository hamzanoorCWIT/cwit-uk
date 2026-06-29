import type { Metadata } from "next";
import JsonLdScript from "@/app/components/seo/JsonLdScript";
import { fetchSeoByUri } from "@/app/lib/home-seo-api";
import { getJsonLdScriptContent, yoastSeoToMetadata } from "@/app/lib/yoast-metadata";
import { OUR_WORK_LISTING_VARIABLES } from "@/app/lib/our-work-api";

const OUR_WORK_URI = OUR_WORK_LISTING_VARIABLES.uri;

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  try {
    const seo = await fetchSeoByUri(OUR_WORK_URI);
    return yoastSeoToMetadata(seo);
  } catch {
    return {};
  }
}

export default async function OurWorkLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let jsonLd: string | null = null;
  try {
    const seo = await fetchSeoByUri(OUR_WORK_URI);
    jsonLd = getJsonLdScriptContent(seo);
  } catch {
    jsonLd = null;
  }

  return (
    <>
      {jsonLd ? <JsonLdScript content={jsonLd} /> : null}
      {children}
    </>
  );
}
