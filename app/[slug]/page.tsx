import { redirect } from "next/navigation";

/** Legacy URL: /[slug] → /our-work/[slug] */
export default async function LegacyRootPortfolioPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const slugNorm = slug?.replace(/^\/+|\/+$/g, "").trim();
  if (!slugNorm) {
    redirect("/our-work");
  }
  redirect(`/our-work/${slugNorm}`);
}
