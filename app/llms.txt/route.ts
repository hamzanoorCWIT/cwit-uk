/**
 * /llms.txt — a Markdown index of the site for AI assistants (GEO).
 * The Services list is generated from WordPress, so it always matches the
 * Leading Service pages that are live and indexable. Regenerated hourly.
 */

import { LEADING_SERVICE_LANDINGS } from "@/app/lib/leading-service-landings";
import {
  fetchLeadingServicesIndex,
  getSiteUrl,
  leadingServiceRoutePath,
} from "@/app/lib/leading-service-seo";
import { STUDIO_ROUTES } from "@/app/lib/studio-routes";

export const revalidate = 3600;

/**
 * Company description carried over unchanged from the previous static
 * /llms.txt. Replace only with wording approved by the content owner.
 */
const COMPANY_DESCRIPTION =
  "CWIT (Clear Wave Information Technology) is a digital studio that designs and builds websites, products, brands, and AI-powered systems for businesses. It brings strategy, design, engineering, and growth into one practice so companies can launch clearer experiences, automate work, and make better decisions.";

type LinkLine = { title: string; path: string; description?: string };

const CORE_PAGES: LinkLine[] = [
  {
    title: "CWIT homepage",
    path: "/",
    description: "Overview of CWIT, featured work, studios, and how to start a project.",
  },
  {
    title: "About Us",
    path: "/about-us",
    description:
      "Who CWIT is and how the studio builds digital experiences, products, and systems.",
  },
  {
    title: "Services",
    path: "/services",
    description: "Studios and capabilities across design, development, branding, and AI.",
  },
  {
    title: "Our Work",
    path: "/our-work",
    description: "Selected projects and case studies.",
  },
  {
    title: "Contact",
    path: "/contact-us",
    description: "Project inquiries and studio contact details.",
  },
];

const STUDIO_PAGES: LinkLine[] = [
  {
    title: "Digital Experience Studio",
    path: STUDIO_ROUTES.digitalExperience,
    description: "Websites, digital platforms, and experience design.",
  },
  {
    title: "Application Development Studio",
    path: STUDIO_ROUTES.applicationDevelopment,
    description: "Web apps, mobile apps, and custom product engineering.",
  },
  {
    title: "Growth & Branding Studio",
    path: STUDIO_ROUTES.growthBranding,
    description: "Brand systems, campaigns, and growth-focused digital work.",
  },
  {
    title: "AI & Things",
    path: STUDIO_ROUTES.aiAndThings,
    description:
      "Practical AI, automation, and intelligent systems for business workflows.",
  },
];

const COMPANY_PAGES: LinkLine[] = [
  { title: "Blogs", path: "/blogs", description: "Articles and studio writing." },
  {
    title: "Privacy Policy",
    path: "/privacy-policy",
    description: "How CWIT handles personal information.",
  },
  {
    title: "Terms & Conditions",
    path: "/terms-and-conditions",
    description: "Website and engagement terms.",
  },
];

/** "Mobile App Development Company UK | CWIT" → "Mobile App Development Company UK". */
function stripSiteSuffix(title: string): string {
  return title.replace(/\s*[|\-–—]\s*CWIT\s*$/i, "").trim();
}

function oneLine(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function formatLine(siteUrl: string, line: LinkLine): string {
  const url = line.path === "/" ? `${siteUrl}/` : `${siteUrl}${line.path}`;
  const description = line.description ? oneLine(line.description) : "";
  return `- [${oneLine(line.title)}](${url})${description ? `: ${description}` : ""}`;
}

function section(heading: string, siteUrl: string, lines: LinkLine[]): string[] {
  if (!lines.length) return [];
  return [`## ${heading}`, "", ...lines.map((line) => formatLine(siteUrl, line)), ""];
}

export async function GET(): Promise<Response> {
  const siteUrl = getSiteUrl();
  const index = await fetchLeadingServicesIndex();

  // Only indexable Leading Services that have a frontend route.
  const services: LinkLine[] = index
    .filter((entry) => entry.indexable && entry.slug in LEADING_SERVICE_LANDINGS)
    .map((entry) => ({
      title: stripSiteSuffix(entry.title || "") || entry.slug,
      path: leadingServiceRoutePath(entry.slug),
      description: entry.metaDesc || undefined,
    }));

  const body = [
    "# CWIT",
    "",
    `> ${COMPANY_DESCRIPTION}`,
    "",
    ...section("Services", siteUrl, services),
    ...section("Core", siteUrl, CORE_PAGES),
    ...section("Studios", siteUrl, STUDIO_PAGES),
    ...section("Company", siteUrl, COMPANY_PAGES),
  ]
    .join("\n")
    .trimEnd();

  return new Response(`${body}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
