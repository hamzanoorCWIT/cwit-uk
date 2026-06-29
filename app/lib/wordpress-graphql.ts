/**
 * Server-side WordPress WPGraphQL fetcher.
 * Prefers WORDPRESS_GRAPHQL_URL; falls back to NEXT_PUBLIC_WP_GRAPHQL_URL.
 */

const DEFAULT_GRAPHQL_ENDPOINT = "http://cwitmain.local/graphql";

export function getWordPressGraphqlEndpoint(): string {
  return (
    process.env.NEXT_PUBLIC_WP_GRAPHQL_URL ||
    DEFAULT_GRAPHQL_ENDPOINT
  );
}

export type GraphQLResponse<T> = {
  data?: T;
  errors?: Array<{ message: string }>;
};

export async function fetchWordPressGraphQL<T>(
  query: string,
  variables?: Record<string, unknown>
): Promise<GraphQLResponse<T>> {
  const endpoint = getWordPressGraphqlEndpoint();

  const res = await fetch(endpoint, {
    method: "POST",
    cache: "no-store",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
  });

  if (!res.ok) {
    throw new Error(`GraphQL request failed with status ${res.status}`);
  }

  return (await res.json()) as GraphQLResponse<T>;
}
