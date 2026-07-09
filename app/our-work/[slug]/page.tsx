import { renderPortfolioDetailPage } from "@/app/portfolio/renderPortfolioDetailPage";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function OurWorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return renderPortfolioDetailPage(slug);
}
