import type { Metadata } from "next";
import AiFigmaPage from "./AiFigmaPage";
import { AI_PAGE_ID, fetchAiPageContent } from "@/app/lib/ai-page-content";
import { fetchSeoByPageId } from "@/app/lib/home-seo-api";
import { yoastSeoToMetadata } from "@/app/lib/yoast-metadata";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  try {
    const seo = await fetchSeoByPageId(AI_PAGE_ID);
    return yoastSeoToMetadata(seo);
  } catch {
    return {};
  }
}

export default async function AiAndThingsPage() {
  const content = await fetchAiPageContent();
  return <AiFigmaPage content={content} />;
}
