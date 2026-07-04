import { renderPortfolioDetailPage } from "@/app/portfolio/renderPortfolioDetailPage";

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return renderPortfolioDetailPage(slug);
}

/*
  Legacy design (commented out — see PortfolioDetailLegacy.tsx):

  import PortfolioDetailLegacy from "@/app/components/portfolio/PortfolioDetailLegacy";
  import { fetchPortfolioBySlug } from "@/app/lib/our-work-api";

  const res = await fetchPortfolioBySlug(slugNorm);
  return <PortfolioDetailLegacy portfolio={res.data.portfolio} />;
*/
