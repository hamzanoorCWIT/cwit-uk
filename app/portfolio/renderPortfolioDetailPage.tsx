import { notFound } from "next/navigation";
import WorkDetails2View from "@/app/components/portfolio/WorkDetails2View";
// Legacy layout preserved in PortfolioDetailLegacy.tsx — re-enable if needed.
import {
  fetchPortfolioBySlug,
  fetchPortfoliosList,
} from "@/app/lib/our-work-api";
import {
  mapPortfoliosToRelatedFallback,
  normalizeWorkDetailsV2,
  type WorkDetailsV2RelatedItem,
} from "@/app/lib/portfolio-work-details-v2";
import { fetchDefaultContactPage, getContactPageFields } from "@/app/lib/contact-api";
import { resolveContactFormProps } from "@/app/lib/contact-form-config";

export async function renderPortfolioDetailPage(slug: string) {
  const slugNorm = slug?.replace(/^\/+|\/+$/g, "").trim();
  if (!slugNorm) {
    notFound();
  }

  const res = await fetchPortfolioBySlug(slugNorm);
  if (!res.data?.portfolio) {
    notFound();
  }

  const portfolio = res.data.portfolio;

  let relatedFallback: WorkDetailsV2RelatedItem[] = [];
  try {
    const listRes = await fetchPortfoliosList();
    relatedFallback = mapPortfoliosToRelatedFallback(
      listRes.data?.portfolios?.nodes,
      slugNorm
    );
  } catch {
    relatedFallback = [];
  }

  const viewModel = normalizeWorkDetailsV2(portfolio, relatedFallback);
  if (!viewModel) {
    notFound();
  }

  let contactForm = resolveContactFormProps(undefined, { useDefaultFields: true });
  try {
    const contactRes = await fetchDefaultContactPage();
    const contactFields = getContactPageFields(contactRes.data);
    contactForm = resolveContactFormProps(
      (contactFields?.contactFormSettings ?? undefined) as Record<string, unknown> | undefined,
      { useDefaultFields: true }
    );
  } catch {
    contactForm = resolveContactFormProps(undefined, { useDefaultFields: true });
  }

  return <WorkDetails2View data={viewModel} contactForm={contactForm} />;
}
