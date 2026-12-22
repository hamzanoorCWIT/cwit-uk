const routes = new Map([
  ["website design & development", "/web-app"],
  ["web application development", "/web-app"],
  ["landing page design", "/web-app"],
  ["mobile application development", "/mobile-app"],
  ["logo design", "/logo-app"],
  ["branding & identity", "/logo-app"],
  ["branding, identity & strategy", "/logo-app"],
  ["search engine optimisation", "/seo-app"],
  ["search engine optimisation / seo", "/seo-app"],
  ["search engine optimisation (seo)", "/seo-app"],
  ["seo", "/seo-app"],
  ["ecommerce solutions", "/ecommerce-app"],
  ["digital marketing", "/marketing-app"],
  ["cybersecurity", "/security-app"],
  ["ui/ux design", "/ui-ux-app"],
  ["ui/ux, design system", "/ui-ux-app"],
  ["flutter development", "/flutter-app"],
  ["react development", "/react"],
  ["wordpress development", "/wordpress"],
  ["salesforce", "/salesforce"],
].map(([title, route]): [string, string] => [serviceKey(title), route]));

export function serviceKey(title: string) {
  return title.toLowerCase().replace(/\s+/g, "");
}

export function serviceCtaText(text: string) {
  return /^get\s+in\s+touch$/i.test(text.trim()) ? "Explore more" : text;
}

type ServiceCta = {
  title: string;
  ctaText?: string;
  ctaLink?: string;
};

export function resolveServiceCta(
  card: ServiceCta,
  options: { homeCardTitle?: string; fallback?: string } = {}
) {
  if (!card.ctaText) return {};
  const ctaText = serviceCtaText(card.ctaText);
  if (ctaText === card.ctaText) return {};

  const link = card.ctaLink?.trim();
  const genericHomeLink =
    options.homeCardTitle !== undefined && /^\/contact-us\/?$/i.test(link || "");
  if (link && !genericHomeLink) return { ctaText, ctaLink: link };

  const route =
    routes.get(serviceKey(card.title)) ??
    routes.get(serviceKey(options.homeCardTitle || ""));
  return { ctaText, ctaLink: route || link || options.fallback || "/contact-us" };
}
