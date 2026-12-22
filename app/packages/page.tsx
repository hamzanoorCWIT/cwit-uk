import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchPackagesContent, fetchPackagesDetails } from "@/app/lib/packages-api";
import PackagesPage from "./PackagesPage";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const content = await fetchPackagesContent();
  if (!content) return {};
  return {
    title: content.seo.title || undefined,
    description: content.seo.description || undefined,
    alternates: { canonical: "/packages/" },
  };
}

export default async function Page() {
  const [content, details] = await Promise.all([fetchPackagesContent(), fetchPackagesDetails()]);
  if (!content) notFound();
  return <PackagesPage content={content} details={details} />;
}
