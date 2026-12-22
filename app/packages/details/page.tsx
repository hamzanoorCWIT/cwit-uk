import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchPackagesContent, fetchPackagesDetails } from "@/app/lib/packages-api";
import PackagesPage from "../PackagesPage";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const [content, details] = await Promise.all([fetchPackagesContent(), fetchPackagesDetails()]);
  if (!content) return {};
  const title = details.banner.title || content.seo.title;
  return {
    title: title && content.seo.title && title !== content.seo.title ? `${title} | ${content.seo.title}` : title || undefined,
    description: content.seo.description || undefined,
    alternates: { canonical: "/packages/details/" },
  };
}

export default async function Page() {
  const [content, details] = await Promise.all([fetchPackagesContent(), fetchPackagesDetails()]);
  if (!content) notFound();
  return <PackagesPage content={content} details={details} view="details" />;
}
