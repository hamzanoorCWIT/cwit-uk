/**
 * Server-side WordPress WPGraphQL fetcher.
 * Prefers WORDPRESS_GRAPHQL_URL (server-only); falls back to NEXT_PUBLIC_WP_GRAPHQL_URL.
 */

export function getWordPressGraphqlEndpoint(): string {
  return (
    process.env.WORDPRESS_GRAPHQL_URL?.trim() ||
    process.env.NEXT_PUBLIC_WP_GRAPHQL_URL?.trim() || ""
  );
}

export type GraphQLResponse<T> = {
  data?: T;
  errors?: Array<{ message: string }>;
};

export const WORDPRESS_REVALIDATE_SECONDS = 3600;

export async function fetchWordPressGraphQL<T>(
  query: string,
  variables?: Record<string, unknown>
): Promise<GraphQLResponse<T>> {
  const endpoint = getWordPressGraphqlEndpoint();

  const res = await fetch(endpoint, {
    method: "POST",
    next: { revalidate: WORDPRESS_REVALIDATE_SECONDS },
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
  });

  if (!res.ok) {
    throw new Error(`GraphQL request failed with status ${res.status}`);
  }

  return (await res.json()) as GraphQLResponse<T>;
}
