import { cache } from "react";
import { getWordPressGraphqlEndpoint } from "./wordpress-graphql";
import { PACKAGES_DETAILS_QUERY, PACKAGES_QUERY, packagesDetailsShape, packagesShape, type FieldShape, type PackagesContent, type PackagesDetailsContent } from "./packages-schema";

export const PACKAGES_PAGE_URI = process.env.NEXT_PUBLIC_PACKAGES_PAGE_URI?.trim() || "/packages/";
// The details fields live on their own WordPress page ("Packages Details").
export const PACKAGES_DETAILS_PAGE_URI = process.env.NEXT_PUBLIC_PACKAGES_DETAILS_PAGE_URI?.trim() || "/packages-details/";

type PageRef = { uri: string; databaseId?: string };

// Missing/cleared ACF values remain empty, never replaced by bundled marketing copy.
function normaliseString(value: unknown): string {
  // WPGraphQL for ACF returns select fields as a one-item list.
  if (Array.isArray(value)) value = value.find(item => typeof item === "string");
  return typeof value === "string" ? value.trim() : "";
}

function normaliseRows(value: unknown, shape: FieldShape): Record<string, unknown>[] {
  const list = Array.isArray(value) ? value
    : value && typeof value === "object" && Array.isArray((value as { nodes?: unknown }).nodes)
      ? (value as { nodes: unknown[] }).nodes : [];
  return list.filter(row => row && typeof row === "object").map(row => normaliseGroup(row, shape));
}

function normaliseGroup(value: unknown, shape: FieldShape): Record<string, unknown> {
  const source = value && typeof value === "object" && !Array.isArray(value)
    ? value as Record<string, unknown> : {};
  return Object.fromEntries(Object.entries(shape).map(([key, field]) => [
    key,
    field === "string" ? normaliseString(source[key])
      : field === "boolean" ? source[key] === true
      : Array.isArray(field) ? normaliseRows(source[key], field[0] as FieldShape)
      : normaliseGroup(source[key], field as FieldShape),
  ]));
}

export function normalisePackagesContent(value: unknown): PackagesContent | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const content = normaliseGroup(value, packagesShape as FieldShape) as unknown as PackagesContent;
  if (!content.hero.title) return null;
  return content;
}

async function requestPackagesPage(query: string, page: PageRef): Promise<{ data?: { page?: Record<string, unknown> | null }; errors?: { message?: string }[] }> {
  const endpoint = getWordPressGraphqlEndpoint();
  if (!endpoint) throw new Error("WordPress GraphQL endpoint is not configured.");
  const databaseId = page.databaseId;
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal: AbortSignal.timeout(20000),
    // Do not retain a pre-import schema error during local WordPress setup.
    ...(process.env.NODE_ENV === "development"
      ? { cache: "no-store" as const }
      : { next: { revalidate: 60, tags: ["packages-page"] } }),
    body: JSON.stringify({ query, variables: {
      id: databaseId || page.uri,
      idType: databaseId ? "DATABASE_ID" : "URI",
    } }),
  });
  if (!response.ok) throw new Error(`Packages WordPress request failed (${response.status}).`);
  return response.json();
}

export const fetchPackagesContent = cache(async (): Promise<PackagesContent | null> => {
  const result = await requestPackagesPage(PACKAGES_QUERY, { uri: PACKAGES_PAGE_URI, databaseId: process.env.NEXT_PUBLIC_PACKAGES_PAGE_ID?.trim() });
  if (result.errors?.length) {
    const missingPackagesField = result.errors.every(error =>
      error.message?.includes('Cannot query field "packagesPage" on type "Page"')
    );
    if (missingPackagesField) {
      console.warn("[packages] Packages ACF field group is not exposed on the configured WordPress site. Import it and publish the Packages page.");
      return null;
    }
    console.error("[packages] WordPress GraphQL errors:", result.errors);
    throw new Error("WordPress could not load the Packages fields. Check the server log for the specific GraphQL error.");
  }
  return normalisePackagesContent(result.data?.page?.packagesPage);
});

const emptyDetails = () => normaliseGroup({}, packagesDetailsShape as FieldShape) as unknown as PackagesDetailsContent;

/** Details-page fields. Empty (sections hidden) until the "Packages Details Page" ACF group is imported; never breaks the page. */
export const fetchPackagesDetails = cache(async (): Promise<PackagesDetailsContent> => {
  try {
    const result = await requestPackagesPage(PACKAGES_DETAILS_QUERY, { uri: PACKAGES_DETAILS_PAGE_URI, databaseId: process.env.NEXT_PUBLIC_PACKAGES_DETAILS_PAGE_ID?.trim() });
    if (result.errors?.length) {
      const missing = result.errors.some(error => error.message?.includes('"packagesDetails"'));
      if (missing) console.warn("[packages] Packages Details ACF group is not imported yet; its sections stay hidden.");
      else console.error("[packages] WordPress GraphQL errors (details):", result.errors);
      return emptyDetails();
    }
    const value = result.data?.page?.packagesDetails;
    return normaliseGroup(value, packagesDetailsShape as FieldShape) as unknown as PackagesDetailsContent;
  } catch (error) {
    console.error("[packages] Could not load the Packages Details fields:", error);
    return emptyDetails();
  }
});
